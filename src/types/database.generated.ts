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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      s360_activities: {
        Row: {
          available_on: string
          choices: string[] | null
          closes_on: string | null
          created_at: string
          created_by: string
          id: string
          instructions: string
          lesson_id: string
          published_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          available_on: string
          choices?: string[] | null
          closes_on?: string | null
          created_at?: string
          created_by: string
          id?: string
          instructions: string
          lesson_id: string
          published_at?: string | null
          title: string
        }
        Update: {
          available_on?: string
          choices?: string[] | null
          closes_on?: string | null
          created_at?: string
          created_by?: string
          id?: string
          instructions?: string
          lesson_id?: string
          published_at?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_activities_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "s360_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_activity_submissions: {
        Row: {
          activity_id: string
          is_correct: boolean | null
          response: string
          student_id: string
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          is_correct?: boolean | null
          response: string
          student_id: string
          submitted_at?: string
        }
        Update: {
          activity_id?: string
          is_correct?: boolean | null
          response?: string
          student_id?: string
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_activity_submissions_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "s360_activities"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_classes: {
        Row: {
          created_at: string
          created_by: string
          id: string
          join_code: string
          name: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          join_code?: string
          name: string
          organization_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          join_code?: string
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_classes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "s360_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_lessons: {
        Row: {
          bible_passage: string | null
          body: string
          class_id: string
          created_at: string
          created_by: string
          id: string
          lesson_date: string
          published_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          bible_passage?: string | null
          body: string
          class_id: string
          created_at?: string
          created_by: string
          id?: string
          lesson_date: string
          published_at?: string | null
          title: string
        }
        Update: {
          bible_passage?: string | null
          body?: string
          class_id?: string
          created_at?: string
          created_by?: string
          id?: string
          lesson_date?: string
          published_at?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_lessons_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "s360_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_memberships: {
        Row: {
          active: boolean
          organization_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          organization_id: string
          role: string
          user_id: string
        }
        Update: {
          active?: boolean
          organization_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_memberships_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "s360_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_organizations: {
        Row: {
          id: string
          is_demo: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_demo?: boolean
          name: string
        }
        Update: {
          id?: string
          is_demo?: boolean
          name?: string
        }
        Relationships: []
      }
      s360_practice_results: {
        Row: {
          completed_at: string
          id: string
          lesson_id: string
          score: number
          student_id: string
          total: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          lesson_id: string
          score: number
          student_id: string
          total: number
        }
        Update: {
          completed_at?: string
          id?: string
          lesson_id?: string
          score?: number
          student_id?: string
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "s360_practice_results_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "s360_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_student_classes: {
        Row: {
          class_id: string
          joined_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          joined_at?: string
          student_id: string
        }
        Update: {
          class_id?: string
          joined_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_student_classes_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "s360_classes"
            referencedColumns: ["id"]
          },
        ]
      }
      s360_teacher_classes: {
        Row: {
          class_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          class_id: string
          teacher_id: string
        }
        Update: {
          class_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "s360_teacher_classes_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "s360_classes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      s360_join_class: { Args: { code: string }; Returns: string }
      s360_learning: { Args: { org: string; payload: Json }; Returns: string }
      s360_teacher_info: { Args: { org: string }; Returns: Json }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  s360_api: {
    Tables: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
  s360_api: {
    Enums: {},
  },
} as const
