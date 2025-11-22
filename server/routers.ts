import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { supabase } from "./supabase";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  supporters: router({
    add: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Valid email is required"),
        village: z.string().min(1, "Village is required"),
        priorityIssue: z.string().min(1, "Priority issue is required"),
        supportType: z.string().min(1, "Support type is required"),
      }))
      .mutation(async ({ input }) => {
        const { error } = await supabase
          .from('supporters')
          .insert({
            name: input.name,
            email: input.email,
            village: input.village,
            priority_issue: input.priorityIssue,
            support_type: input.supportType,
            source: "campaign_website_v4_canal_youth",
          });
        
        if (error) {
          throw new Error(error.message);
        }
        
        return { success: true };
      }),
    
    list: publicProcedure.query(async () => {
      const { data, error } = await supabase
        .from('supporters')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        throw new Error(error.message);
      }
      
      return data || [];
    }),
  }),
});

export type AppRouter = typeof appRouter;
