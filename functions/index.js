export async function onRequest({ request, next }) {
    const url = new URL(request.url);
    if (url.pathname !== "/" || (request.method !== "GET" && request.method !== "HEAD")) {
        return next();
    }

    const cacheControl = "private, no-store";
    if (request.cf?.country === "CN") {
        url.pathname = "/zh-CN/";
        return new Response(null, {
            status: 302,
            headers: { Location: url.href, "Cache-Control": cacheControl },
        });
    }

    const response = await next();
    const homepage = new Response(response.body, response);
    homepage.headers.set("Cache-Control", cacheControl);
    return homepage;
}
