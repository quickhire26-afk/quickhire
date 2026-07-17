export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          created_at: string | null
          id: string
          job_id: string
          job_source: string
          resume_url: string
          status: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          job_id: string
          job_source: string
          resume_url: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          job_id?: string
          job_source?: string
          resume_url?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      chat_rules: {
        Row: {
          created_at: string | null
          id: string
          initial_message: string
          pathname: string
          suggested_actions: Json | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          initial_message: string
          pathname: string
          suggested_actions?: Json | null
        }
        Update: {
          created_at?: string | null
          id?: string
          initial_message?: string
          pathname?: string
          suggested_actions?: Json | null
        }
        Relationships: []
      }
      job_reports: {
        Row: {
          created_at: string | null
          details: string | null
          id: string
          job_id: string | null
          reason: string | null
          reporter_id: string | null
          status: string | null
        }
        Insert: {
          created_at?: string | null
          details?: string | null
          id?: string
          job_id?: string | null
          reason?: string | null
          reporter_id?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          details?: string | null
          id?: string
          job_id?: string | null
          reason?: string | null
          reporter_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      jobs: {
        Row: {
          boost_end_date: string | null
          company: string | null
          created_at: string | null
          description: string | null
          employer_id: string | null
          id: string
          is_sponsored: boolean | null
          job_type: string | null
          location: string | null
          priority_level: number | null
          salary: string | null
          source: string | null
          status: string | null
          title: string
          updated_at: string | null
          url: string | null
        }
        Insert: {
          boost_end_date?: string | null
          company?: string | null
          created_at?: string | null
          description?: string | null
          employer_id?: string | null
          id?: string
          is_sponsored?: boolean | null
          job_type?: string | null
          location?: string | null
          priority_level?: number | null
          salary?: string | null
          source?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
          url?: string | null
        }
        Update: {
          boost_end_date?: string | null
          company?: string | null
          created_at?: string | null
          description?: string | null
          employer_id?: string | null
          id?: string
          is_sponsored?: boolean | null
          job_type?: string | null
          location?: string | null
          priority_level?: number | null
          salary?: string | null
          source?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
          url?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          application_id: string
          content: string
          created_at: string | null
          id: string
          sender_id: string
        }
        Insert: {
          application_id: string
          content: string
          created_at?: string | null
          id?: string
          sender_id: string
        }
        Update: {
          application_id?: string
          content?: string
          created_at?: string | null
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_education: {
        Row: {
          city_state: string | null
          created_at: string | null
          education_type: string | null
          end_date: string | null
          field_of_study: string | null
          id: string
          institution_name: string | null
          is_current: boolean | null
          start_date: string | null
          user_id: string | null
        }
        Insert: {
          city_state?: string | null
          created_at?: string | null
          education_type?: string | null
          end_date?: string | null
          field_of_study?: string | null
          id?: string
          institution_name?: string | null
          is_current?: boolean | null
          start_date?: string | null
          user_id?: string | null
        }
        Update: {
          city_state?: string | null
          created_at?: string | null
          education_type?: string | null
          end_date?: string | null
          field_of_study?: string | null
          id?: string
          institution_name?: string | null
          is_current?: boolean | null
          start_date?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          city_state: string | null
          country: string | null
          created_at: string | null
          current_onboarding_step: number | null
          email: string | null
          first_name: string | null
          full_name: string | null
          id: string
          is_admin: boolean | null
          is_public: boolean | null
          is_verified: boolean | null
          last_name: string | null
          location: string | null
          onboarding_completed: boolean | null
          phone: string | null
          phone_number: string | null
          postal_code: string | null
          resume_url: string | null
          role: string | null
          show_phone_on_profile: boolean | null
          skills: string[] | null
          street_address: string | null
          telegram_premium: boolean | null
          telegram_username: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          city_state?: string | null
          country?: string | null
          created_at?: string | null
          current_onboarding_step?: number | null
          email?: string | null
          first_name?: string | null
          full_name?: string | null
          id: string
          is_admin?: boolean | null
          is_public?: boolean | null
          is_verified?: boolean | null
          last_name?: string | null
          location?: string | null
          onboarding_completed?: boolean | null
          phone?: string | null
          phone_number?: string | null
          postal_code?: string | null
          resume_url?: string | null
          role?: string | null
          show_phone_on_profile?: boolean | null
          skills?: string[] | null
          street_address?: string | null
          telegram_premium?: boolean | null
          telegram_username?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          city_state?: string | null
          country?: string | null
          created_at?: string | null
          current_onboarding_step?: number | null
          email?: string | null
          first_name?: string | null
          full_name?: string | null
          id?: string
          is_admin?: boolean | null
          is_public?: boolean | null
          is_verified?: boolean | null
          last_name?: string | null
          location?: string | null
          onboarding_completed?: boolean | null
          phone?: string | null
          phone_number?: string | null
          postal_code?: string | null
          resume_url?: string | null
          role?: string | null
          show_phone_on_profile?: boolean | null
          skills?: string[] | null
          street_address?: string | null
          telegram_premium?: boolean | null
          telegram_username?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      saved_jobs: {
        Row: {
          created_at: string | null
          id: string
          job_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          job_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          job_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      search_relevance_feedback: {
        Row: {
          additional_details: string | null
          created_at: string | null
          id: string
          rating_emoji: string | null
          reasons: string[] | null
          search_query_context: string | null
          user_id: string | null
        }
        Insert: {
          additional_details?: string | null
          created_at?: string | null
          id?: string
          rating_emoji?: string | null
          reasons?: string[] | null
          search_query_context?: string | null
          user_id?: string | null
        }
        Update: {
          additional_details?: string | null
          created_at?: string | null
          id?: string
          rating_emoji?: string | null
          reasons?: string[] | null
          search_query_context?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          message: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          message?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          message?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          id: string
          paystack_response: Json | null
          reference: string | null
          status: string | null
          target_id: string | null
          target_type: string | null
          user_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          id?: string
          paystack_response?: Json | null
          reference?: string | null
          status?: string | null
          target_id?: string | null
          target_type?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          id?: string
          paystack_response?: Json | null
          reference?: string | null
          status?: string | null
          target_id?: string | null
          target_type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      trending_searches: {
        Row: {
          category: string
          created_at: string | null
          id: string
          label: string
          link: string
          sort_order: number | null
        }
        Insert: {
          category: string
          created_at?: string | null
          id?: string
          label: string
          link: string
          sort_order?: number | null
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: string
          label?: string
          link?: string
          sort_order?: number | null
        }
        Relationships: []
      }
      user_certifications: {
        Row: {
          id: string
          name: string
          user_id: string | null
        }
        Insert: {
          id?: string
          name: string
          user_id?: string | null
        }
        Update: {
          id?: string
          name?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
