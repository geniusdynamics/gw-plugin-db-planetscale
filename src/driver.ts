import { defineDatabaseDriver } from "@genius/workspace-plugin-sdk";

export default defineDatabaseDriver({
	driver: "planetscale",
	load: () => import("@planetscale/database"),
});
