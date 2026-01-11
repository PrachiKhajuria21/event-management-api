import { EventInterface, GetEventOptions, EventWithCategories } from "../interface/event.interface";
import { getPool } from "../config/db.config";

class EventRepository {
  public getEventById = async (eventId: string) => {
    try {
      const pool = getPool();
      
      // Get event with categories
      const result = await pool.query(
        `SELECT 
          e.id, e.name, e.description, e.start_time, e.end_time, e.created_at, e.updated_at,
          COALESCE(
            json_agg(
              json_build_object('id', c.id, 'name', c.name)
            ) FILTER (WHERE c.id IS NOT NULL),
            '[]'
          ) as categories
        FROM events e
        LEFT JOIN event_categories ec ON e.id = ec.event_id
        LEFT JOIN categories c ON ec.category_id = c.id
        WHERE e.id = $1
        GROUP BY e.id`,
        [eventId]
      );

      return { data: result.rows[0] || null, error: null };
    } catch (error) {
      console.log("error in getEventById", error);
      return { data: null, error: error };
    }
  };

  public getEvent = async ({ page, category_id }: GetEventOptions) => {
    try {
      const pool = getPool();
      const skip = (page - 1) * 10;
      const limit = 10;

      let query = `
        SELECT 
          e.id, e.name, e.description, e.start_time, e.end_time,
          COALESCE(
            json_agg(
              json_build_object('id', c.id, 'name', c.name)
            ) FILTER (WHERE c.id IS NOT NULL),
            '[]'
          ) as categories
        FROM events e
        LEFT JOIN event_categories ec ON e.id = ec.event_id
        LEFT JOIN categories c ON ec.category_id = c.id
      `;

      const queryParams: any[] = [];
      let paramIndex = 1;

      // Filter by category if provided
      if (category_id) {
        const categoryIds = Array.isArray(category_id) ? category_id : [category_id];
        query += ` WHERE e.id IN (
          SELECT DISTINCT event_id 
          FROM event_categories 
          WHERE category_id = ANY($${paramIndex}::uuid[])
        )`;
        queryParams.push(categoryIds);
        paramIndex++;
      }

      query += ` GROUP BY e.id ORDER BY e.start_time ASC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
      queryParams.push(limit, skip);

      const result = await pool.query(query, queryParams);

      // Get total count
      let countQuery = "SELECT COUNT(DISTINCT e.id) as count FROM events e";
      const countParams: any[] = [];
      
      if (category_id) {
        const categoryIds = Array.isArray(category_id) ? category_id : [category_id];
        countQuery += ` INNER JOIN event_categories ec ON e.id = ec.event_id WHERE ec.category_id = ANY($1::uuid[])`;
        countParams.push(categoryIds);
      }

      const countResult = await pool.query(countQuery, countParams);
      const total = parseInt(countResult.rows[0].count);

      return { data: { data: result.rows, total }, error: null };
    } catch (error) {
      console.log("error in getEvent ", error);
      return { data: null, error: error };
    }
  };

  public deleteEvent = async (eventId: string) => {
    try {
      const pool = getPool();
      
      // Delete event (cascade will handle event_categories)
      const result = await pool.query(
        "DELETE FROM events WHERE id = $1 RETURNING id",
        [eventId]
      );

      return { data: result.rows[0], error: null };
    } catch (error) {
      console.log("error in deleteEvent", error);
      return { data: null, error: error };
    }
  };

  public createEvent = async (eventData: EventInterface & { category_id: string[] }) => {
    const pool = getPool();
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      // Insert event
      const eventResult = await client.query(
        `INSERT INTO events (name, description, start_time, end_time) 
         VALUES ($1, $2, $3, $4) 
         RETURNING id`,
        [eventData.name, eventData.description, eventData.start_time, eventData.end_time]
      );

      const eventId = eventResult.rows[0].id;

      // Insert event-category relationships
      if (eventData.category_id && eventData.category_id.length > 0) {
        const categoryValues = eventData.category_id
          .map((_, index) => `($1, $${index + 2})`)
          .join(", ");
        
        const categoryParams = [eventId, ...eventData.category_id];
        
        await client.query(
          `INSERT INTO event_categories (event_id, category_id) VALUES ${categoryValues}`,
          categoryParams
        );
      }

      await client.query("COMMIT");
      return { data: { id: eventId }, error: null };
    } catch (error) {
      await client.query("ROLLBACK");
      console.log("error in createEvent", error);
      return { data: null, error: error };
    } finally {
      client.release();
    }
  };

  public updateEvent = async (
    eventId: string,
    updatePayload: Partial<EventInterface> & { category_id?: string[] }
  ) => {
    const pool = getPool();
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      // Build dynamic update query
      const updateFields: string[] = [];
      const updateValues: any[] = [];
      let paramIndex = 1;

      if (updatePayload.name !== undefined) {
        updateFields.push(`name = $${paramIndex}`);
        updateValues.push(updatePayload.name);
        paramIndex++;
      }
      if (updatePayload.description !== undefined) {
        updateFields.push(`description = $${paramIndex}`);
        updateValues.push(updatePayload.description);
        paramIndex++;
      }
      if (updatePayload.start_time !== undefined) {
        updateFields.push(`start_time = $${paramIndex}`);
        updateValues.push(updatePayload.start_time);
        paramIndex++;
      }
      if (updatePayload.end_time !== undefined) {
        updateFields.push(`end_time = $${paramIndex}`);
        updateValues.push(updatePayload.end_time);
        paramIndex++;
      }

      // Update event if there are fields to update
      if (updateFields.length > 0) {
        updateValues.push(eventId);
        await client.query(
          `UPDATE events SET ${updateFields.join(", ")} WHERE id = $${paramIndex}`,
          updateValues
        );
      }

      // Update categories if provided
      if (updatePayload.category_id !== undefined) {
        // Delete existing category relationships
        await client.query(
          "DELETE FROM event_categories WHERE event_id = $1",
          [eventId]
        );

        // Insert new category relationships
        if (updatePayload.category_id.length > 0) {
          const categoryValues = updatePayload.category_id
            .map((_, index) => `($1, $${index + 2})`)
            .join(", ");
          
          const categoryParams = [eventId, ...updatePayload.category_id];
          
          await client.query(
            `INSERT INTO event_categories (event_id, category_id) VALUES ${categoryValues}`,
            categoryParams
          );
        }
      }

      await client.query("COMMIT");
      return { data: { id: eventId }, error: null };
    } catch (error) {
      await client.query("ROLLBACK");
      console.error("error in updateEvent", error);
      return { data: null, error };
    } finally {
      client.release();
    }
  };

  public checkOverlap = async (
    start_time: Date,
    end_time: Date,
    excludeEventId?: string
  ) => {
    try {
      const pool = getPool();
      
      let query = `
        SELECT 
          e.id, e.name, e.start_time, e.end_time,
          COALESCE(
            json_agg(
              json_build_object('id', c.id, 'name', c.name)
            ) FILTER (WHERE c.id IS NOT NULL),
            '[]'
          ) as categories
        FROM events e
        LEFT JOIN event_categories ec ON e.id = ec.event_id
        LEFT JOIN categories c ON ec.category_id = c.id
        WHERE e.start_time < $1 AND e.end_time > $2
      `;

      const params: any[] = [end_time, start_time];

      if (excludeEventId) {
        query += ` AND e.id != $3`;
        params.push(excludeEventId);
      }

      query += ` GROUP BY e.id LIMIT 1`;

      const result = await pool.query(query, params);

      return { data: result.rows[0] || null, error: null };
    } catch (error) {
      console.error("error in checkOverlap", error);
      return { data: null, error };
    }
  };
}

export default EventRepository;
