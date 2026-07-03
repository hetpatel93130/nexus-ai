import { routingInspector } from "@/lib/ai/runtime/RoutingInspector";

export async function GET() {

    return Response.json(
        routingInspector.get() ?? {}
    );

}