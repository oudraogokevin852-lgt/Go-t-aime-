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
      agencies: {
        Row: {
          country_code: string | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country_code?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          country_code?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      agency_members: {
        Row: {
          agency_id: string
          created_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          role?: string
          user_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_members_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      business_contacts: {
        Row: {
          business_id: string
          company_name: string | null
          contact_type: string
          country_code: string | null
          created_at: string
          do_not_contact: boolean
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          lawful_basis: string | null
          notes: string | null
          phone: string | null
          source: string | null
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          company_name?: string | null
          contact_type?: string
          country_code?: string | null
          created_at?: string
          do_not_contact?: boolean
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          lawful_basis?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          business_id?: string
          company_name?: string | null
          contact_type?: string
          country_code?: string | null
          created_at?: string
          do_not_contact?: boolean
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          lawful_basis?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          source_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_contacts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      business_expenses: {
        Row: {
          amount: number
          business_id: string
          category: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          expense_date: string
          id: string
          receipt_url: string | null
          supplier_name: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          business_id: string
          category: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          expense_date?: string
          id?: string
          receipt_url?: string | null
          supplier_name?: string | null
        }
        Update: {
          amount?: number
          business_id?: string
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          expense_date?: string
          id?: string
          receipt_url?: string | null
          supplier_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_expenses_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      business_members: {
        Row: {
          business_id: string
          created_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          role?: string
          user_id: string
        }
        Update: {
          business_id?: string
          created_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_members_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      business_tasks: {
        Row: {
          assigned_to: string | null
          business_id: string
          created_at: string
          created_by: string | null
          description: string | null
          due_at: string | null
          id: string
          priority: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          business_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          id?: string
          priority?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          business_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          id?: string
          priority?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_tasks_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      businesses: {
        Row: {
          country_code: string | null
          created_at: string
          created_by: string
          default_currency: string
          default_language: string
          id: string
          industry: string | null
          name: string
          timezone: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          country_code?: string | null
          created_at?: string
          created_by?: string
          default_currency?: string
          default_language?: string
          id?: string
          industry?: string | null
          name: string
          timezone?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          country_code?: string | null
          created_at?: string
          created_by?: string
          default_currency?: string
          default_language?: string
          id?: string
          industry?: string | null
          name?: string
          timezone?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      buyer_requirements: {
        Row: {
          agency_id: string
          contact_id: string
          created_at: string
          currency: string
          id: string
          max_price: number | null
          min_area_sqm: number | null
          min_bedrooms: number | null
          min_price: number | null
          notes: string | null
          preferred_cities: string[]
          property_type: string | null
          transaction_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          contact_id: string
          created_at?: string
          currency?: string
          id?: string
          max_price?: number | null
          min_area_sqm?: number | null
          min_bedrooms?: number | null
          min_price?: number | null
          notes?: string | null
          preferred_cities?: string[]
          property_type?: string | null
          transaction_type?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          contact_id?: string
          created_at?: string
          currency?: string
          id?: string
          max_price?: number | null
          min_area_sqm?: number | null
          min_bedrooms?: number | null
          min_price?: number | null
          notes?: string | null
          preferred_cities?: string[]
          property_type?: string | null
          transaction_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "buyer_requirements_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "buyer_requirements_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_items: {
        Row: {
          business_id: string
          created_at: string
          currency: string
          description: string | null
          id: string
          is_active: boolean
          item_type: string
          low_stock_threshold: number | null
          name: string
          sku: string | null
          stock_quantity: number
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_active?: boolean
          item_type?: string
          low_stock_threshold?: number | null
          name: string
          sku?: string | null
          stock_quantity?: number
          unit_price?: number
          updated_at?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          is_active?: boolean
          item_type?: string
          low_stock_threshold?: number | null
          name?: string
          sku?: string | null
          stock_quantity?: number
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_items_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          agency_id: string
          assigned_to: string | null
          contact_type: string
          created_at: string
          email: string | null
          first_name: string
          id: string
          last_name: string | null
          notes: string | null
          phone: string | null
          source: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assigned_to?: string | null
          contact_type?: string
          created_at?: string
          email?: string | null
          first_name: string
          id?: string
          last_name?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          assigned_to?: string | null
          contact_type?: string
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          last_name?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      followups: {
        Row: {
          agency_id: string
          assigned_to: string | null
          contact_id: string | null
          created_at: string
          description: string | null
          due_at: string | null
          id: string
          priority: string
          property_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assigned_to?: string | null
          contact_id?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          id?: string
          priority?: string
          property_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          assigned_to?: string | null
          contact_id?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          id?: string
          priority?: string
          property_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "followups_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followups_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followups_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_transactions: {
        Row: {
          business_id: string
          created_at: string
          created_by: string | null
          id: string
          item_id: string
          quantity_change: number
          reason: string
          reference: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          item_id: string
          quantity_change: number
          reason: string
          reference?: string | null
        }
        Update: {
          business_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string
          quantity_change?: number
          reason?: string
          reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_item_business_fk"
            columns: ["item_id", "business_id"]
            isOneToOne: false
            referencedRelation: "catalog_items"
            referencedColumns: ["id", "business_id"]
          },
          {
            foreignKeyName: "inventory_transactions_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string | null
          agency_id: string
          area_sqm: number | null
          bathrooms: number | null
          bedrooms: number | null
          city: string | null
          created_at: string
          currency: string
          description: string | null
          id: string
          owner_contact_id: string | null
          postal_code: string | null
          price: number | null
          property_type: string | null
          reference: string | null
          status: string
          title: string
          transaction_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agency_id: string
          area_sqm?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          city?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          owner_contact_id?: string | null
          postal_code?: string | null
          price?: number | null
          property_type?: string | null
          reference?: string | null
          status?: string
          title: string
          transaction_type?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          agency_id?: string
          area_sqm?: number | null
          bathrooms?: number | null
          bedrooms?: number | null
          city?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          owner_contact_id?: string | null
          postal_code?: string | null
          price?: number | null
          property_type?: string | null
          reference?: string | null
          status?: string
          title?: string
          transaction_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "properties_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_owner_contact_id_fkey"
            columns: ["owner_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_items: {
        Row: {
          business_id: string
          created_at: string
          description: string
          id: string
          item_id: string | null
          line_total: number
          quantity: number
          sale_id: string
          tax_rate: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          description: string
          id?: string
          item_id?: string | null
          line_total?: number
          quantity?: number
          sale_id: string
          tax_rate?: number
          unit_price?: number
        }
        Update: {
          business_id?: string
          created_at?: string
          description?: string
          id?: string
          item_id?: string | null
          line_total?: number
          quantity?: number
          sale_id?: string
          tax_rate?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "sale_items_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_catalog_business_fk"
            columns: ["item_id", "business_id"]
            isOneToOne: false
            referencedRelation: "catalog_items"
            referencedColumns: ["id", "business_id"]
          },
          {
            foreignKeyName: "sale_items_sale_business_fk"
            columns: ["sale_id", "business_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id", "business_id"]
          },
        ]
      }
      sales: {
        Row: {
          business_id: string
          contact_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          due_at: string | null
          id: string
          notes: string | null
          paid_at: string | null
          sale_number: string | null
          status: string
          subtotal: number
          tax_total: number
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          due_at?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          sale_number?: string | null
          status?: string
          subtotal?: number
          tax_total?: number
          total?: number
          updated_at?: string
        }
        Update: {
          business_id?: string
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          due_at?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          sale_number?: string | null
          status?: string
          subtotal?: number
          tax_total?: number
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_contact_business_fk"
            columns: ["contact_id", "business_id"]
            isOneToOne: false
            referencedRelation: "business_contacts"
            referencedColumns: ["id", "business_id"]
          },
        ]
      }
      sales_activities: {
        Row: {
          activity_type: string
          business_id: string
          contact_id: string | null
          created_by: string | null
          details: string | null
          id: string
          lead_id: string | null
          occurred_at: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          business_id: string
          contact_id?: string | null
          created_by?: string | null
          details?: string | null
          id?: string
          lead_id?: string | null
          occurred_at?: string
          subject: string
        }
        Update: {
          activity_type?: string
          business_id?: string
          contact_id?: string | null
          created_by?: string | null
          details?: string | null
          id?: string
          lead_id?: string | null
          occurred_at?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_activities_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "business_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_activities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "sales_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_inquiries: {
        Row: {
          company: string | null
          country: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          message: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          country?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          message?: string | null
          status?: string
        }
        Update: {
          company?: string | null
          country?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          status?: string
        }
        Relationships: []
      }
      sales_leads: {
        Row: {
          business_id: string
          company_name: string
          contact_name: string | null
          country_code: string | null
          created_at: string
          created_by: string | null
          do_not_contact: boolean
          email: string | null
          id: string
          industry: string | null
          lawful_basis: string | null
          next_follow_up_at: string | null
          notes: string | null
          phone: string | null
          source: string | null
          source_url: string | null
          status: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          company_name: string
          contact_name?: string | null
          country_code?: string | null
          created_at?: string
          created_by?: string | null
          do_not_contact?: boolean
          email?: string | null
          id?: string
          industry?: string | null
          lawful_basis?: string | null
          next_follow_up_at?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          business_id?: string
          company_name?: string
          contact_name?: string | null
          country_code?: string | null
          created_at?: string
          created_by?: string | null
          do_not_contact?: boolean
          email?: string | null
          id?: string
          industry?: string | null
          lawful_basis?: string | null
          next_follow_up_at?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_leads_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      viewings: {
        Row: {
          agency_id: string
          assigned_to: string | null
          contact_id: string
          created_at: string
          ends_at: string | null
          feedback: string | null
          id: string
          property_id: string
          starts_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assigned_to?: string | null
          contact_id: string
          created_at?: string
          ends_at?: string | null
          feedback?: string | null
          id?: string
          property_id: string
          starts_at: string
          status?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          assigned_to?: string | null
          contact_id?: string
          created_at?: string
          ends_at?: string | null
          feedback?: string | null
          id?: string
          property_id?: string
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "viewings_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viewings_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viewings_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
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
} as const
