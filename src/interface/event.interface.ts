export interface EventInterface {
   id?: string;
   name: string;
   description?: string;
   start_time: Date;
   end_time: Date;
   created_at?: Date;
   updated_at?: Date;
}

export interface EventCategoryInterface {
   event_id: string;  
   category_id: string;  
}

export interface EventWithCategories extends EventInterface {
   categories?: CategoryInfo[];
}

export interface CategoryInfo {
   id: string; 
   name: string;
}

export interface GetEventOptions {
   page: number;
   category_id: string | string[] | undefined;
}