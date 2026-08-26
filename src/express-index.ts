import { URLController } from "./controllers";
import globalMiddleware from "./middleware/globalMiddleware";

export default function expressIndex(app: any) {
    globalMiddleware(app);
    URLController(app);
}