import App from "./app";
import EventRoute from "./routes/event.route";

const appServer = new App([
  new EventRoute()
])
appServer.listen()

export default appServer