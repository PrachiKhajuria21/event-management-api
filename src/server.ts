import App from "./app";
import EventRoute from "./routes/event.route";
import CategoryRoute from "./routes/category.route";

const appServer = new App([
  new EventRoute(),
  new CategoryRoute()
])
appServer.listen()

export default appServer