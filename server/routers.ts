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

  issues: router({
    add: publicProcedure
      .input(z.object({
        location: z.string().min(1, "Location is required"),
        category: z.enum(["Housing", "Greenspace", "Safety", "Youth", "Roads"]),
        description: z.string().min(10, "Description must be at least 10 characters"),
        impactLevel: z.enum(["Low", "Medium", "High", "Critical"]).default("Medium"),
        photoUrl: z.string().optional(),
        voterArea: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { error } = await supabase
          .from('issues')
          .insert({
            location: input.location,
            category: input.category,
            description: input.description,
            impact_level: input.impactLevel,
            photo_url: input.photoUrl,
            voter_area: input.voterArea,
          });
        
        if (error) {
          throw new Error(error.message);
        }
        
        return { success: true };
      }),
    
    list: publicProcedure
      .input(z.object({ category: z.string().optional() }).optional())
      .query(async ({ input }) => {
        let query = supabase.from('issues').select('*');
        
        if (input?.category) {
          query = query.eq('category', input.category);
        }
        
        const { data, error } = await query.order('created_at', { ascending: false });
        
        if (error) {
          throw new Error(error.message);
        }
        
        return data || [];
      }),

    stats: publicProcedure.query(async () => {
      const { data, error } = await supabase
        .from('issues')
        .select('category');
      
      if (error) {
        throw new Error(error.message);
      }

      const stats = {
        Housing: 0,
        Greenspace: 0,
        Safety: 0,
        Youth: 0,
        Roads: 0,
      };

      (data || []).forEach((issue: any) => {
        if (issue.category in stats) {
          stats[issue.category as keyof typeof stats]++;
        }
      });

      return stats;
    }),
  }),

  signatures: router({
    add: publicProcedure
      .input(z.object({
        fullName: z.string().min(1, "Full name is required"),
        email: z.string().email("Valid email is required"),
        village: z.string().min(1, "Village is required"),
        topIssue: z.string().optional(),
        signed: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        const { error } = await supabase
          .from('signatures')
          .insert({
            full_name: input.fullName,
            email: input.email,
            village: input.village,
            top_issue: input.topIssue,
            signed: input.signed,
          });
        
        if (error) {
          throw new Error(error.message);
        }
        
        return { success: true };
      }),
    
    list: publicProcedure.query(async () => {
      const { data, error } = await supabase
        .from('signatures')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        throw new Error(error.message);
      }
      
      return data || [];
    }),
    
    count: publicProcedure.query(async () => {
      const { count, error } = await supabase
        .from('signatures')
        .select('*', { count: 'exact', head: true });
      
      if (error) {
        throw new Error(error.message);
      }
      
      return count || 0;
    }),
  }),

  surveys: router({
    add: publicProcedure
      .input(z.object({
        email: z.string().email("Valid email is required"),
        village: z.string().min(1, "Village is required"),
        housingConcern: z.string().optional(),
        housingPriority: z.enum(["Very High", "High", "Medium", "Low"]).optional(),
        greenspaceConcern: z.string().optional(),
        greenspacePriority: z.enum(["Very High", "High", "Medium", "Low"]).optional(),
        youthConcern: z.string().optional(),
        youthPriority: z.enum(["Very High", "High", "Medium", "Low"]).optional(),
        additionalComments: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { error } = await supabase
          .from('surveys')
          .insert({
            email: input.email,
            village: input.village,
            housing_concern: input.housingConcern,
            housing_priority: input.housingPriority,
            greenspace_concern: input.greenspaceConcern,
            greenspace_priority: input.greenspacePriority,
            youth_concern: input.youthConcern,
            youth_priority: input.youthPriority,
            additional_comments: input.additionalComments,
          });
        
        if (error) {
          throw new Error(error.message);
        }
        
        return { success: true };
      }),
    
    list: publicProcedure.query(async () => {
      const { data, error } = await supabase
        .from('surveys')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        throw new Error(error.message);
      }
      
      return data || [];
    }),

    stats: publicProcedure.query(async () => {
      const { data, error } = await supabase
        .from('surveys')
        .select('housing_priority, greenspace_priority, youth_priority');
      
      if (error) {
        throw new Error(error.message);
      }

      const stats = {
        totalResponses: data?.length || 0,
        housingHighPriority: (data || []).filter((s: any) => s.housing_priority === "Very High" || s.housing_priority === "High").length,
        greenspaceHighPriority: (data || []).filter((s: any) => s.greenspace_priority === "Very High" || s.greenspace_priority === "High").length,
        youthHighPriority: (data || []).filter((s: any) => s.youth_priority === "Very High" || s.youth_priority === "High").length,
      };

      return stats;
    }),
  }),
});

export type AppRouter = typeof appRouter;
