import { task } from "@trigger.dev/sdk/v3";

export const exampleTask = task({
  id: "example-task",
  run: async (payload: { message: string }) => {
    console.log("Hello from Trigger.dev!", payload.message);
    return { success: true };
  },
});
