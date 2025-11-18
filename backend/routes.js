import { getPosts, insertPost } from './handle.js';

module.exports = function(routes) {
    routes.get("/", getPosts);
    routes.post("/insert", insertPost);
}