"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { authClient } from "@/features/auth/config/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const additionalInfoSchema = z.object({});

type AdditionalInfoForm = z.infer<typeof additionalInfoSchema>;

export default function AdditionalInfoPage() {
  const router = useRouter();
  const form = useForm<AdditionalInfoForm>({
    resolver: zodResolver(additionalInfoSchema),
    defaultValues: {},
  });

  async function handleSubmit(data: AdditionalInfoForm) {
    await authClient.updateUser(
      {
        // Update fields using data
      },
      {
        onError: (error) => {
          toast.error(error.error.message || "Failed to save data");
        },
      }
    );
    router.push("/");
  }

  return (
    <main className="place-items-center grid h-full">
      <Card className="w-md">
        <CardHeader>
          <CardTitle>Additional Info</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit(handleSubmit)}
            >
              {/* <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            /> */}
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full"
              >
                <LoadingSwap isLoading={form.formState.isSubmitting}>
                  Submit
                </LoadingSwap>
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </main>
  );
}
