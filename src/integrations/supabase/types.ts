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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_citations: {
        Row: {
          chunk_id: string | null
          created_at: string
          file_id: string | null
          id: string
          message_id: string | null
          relevance_score: number | null
          snippet: string
          suggestion_id: string | null
        }
        ComputedFields: never
        Insert: {
          chunk_id?: string | null
          created_at?: string
          file_id?: string | null
          id?: string
          message_id?: string | null
          relevance_score?: number | null
          snippet: string
          suggestion_id?: string | null
        }
        Update: {
          chunk_id?: string | null
          created_at?: string
          file_id?: string | null
          id?: string
          message_id?: string | null
          relevance_score?: number | null
          snippet?: string
          suggestion_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_citations_chunk_id_fkey"
            columns: ["chunk_id"]
            isOneToOne: false
            referencedRelation: "knowledge_chunks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_citations_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "knowledge_files"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_feedback: {
        Row: {
          created_at: string
          edited_text: string | null
          id: string
          outcome: string | null
          rating: string
          suggestion_id: string
          used_as_is: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edited_text?: string | null
          id?: string
          outcome?: string | null
          rating: string
          suggestion_id: string
          used_as_is?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string
          edited_text?: string | null
          id?: string
          outcome?: string | null
          rating?: string
          suggestion_id?: string
          used_as_is?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_feedback_suggestion_id_fkey"
            columns: ["suggestion_id"]
            isOneToOne: false
            referencedRelation: "ai_suggestions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_suggestions: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          attempt_count: number
          confidence: number | null
          content: NonNullable<Json>
          conversation_id: string
          created_at: string
          id: string
          last_blocked_at: string | null
          mode: string | null
          provider_message_id: string | null
          status: string | null
          suggestion_type: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          attempt_count?: number
          confidence?: number | null
          content?: NonNullable<Json>
          conversation_id: string
          created_at?: string
          id?: string
          last_blocked_at?: string | null
          mode?: string | null
          provider_message_id?: string | null
          status?: string | null
          suggestion_type?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          attempt_count?: number
          confidence?: number | null
          content?: NonNullable<Json>
          conversation_id?: string
          created_at?: string
          id?: string
          last_blocked_at?: string | null
          mode?: string | null
          provider_message_id?: string | null
          status?: string | null
          suggestion_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_suggestions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_trainer_rules: {
        Row: {
          channel: string
          correct_answer: string | null
          created_at: string
          created_by: string | null
          enabled: boolean
          id: string
          instruction: string
          notes: string | null
          priority: Database["public"]["Enums"]["trainer_priority"]
          product: string | null
          source_message_id: string | null
          title: string
          triggers: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          correct_answer?: string | null
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          instruction: string
          notes?: string | null
          priority?: Database["public"]["Enums"]["trainer_priority"]
          product?: string | null
          source_message_id?: string | null
          title: string
          triggers?: string[]
          updated_at?: string
        }
        Update: {
          channel?: string
          correct_answer?: string | null
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          instruction?: string
          notes?: string | null
          priority?: Database["public"]["Enums"]["trainer_priority"]
          product?: string | null
          source_message_id?: string | null
          title?: string
          triggers?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      auto_reply_approved_replies: {
        Row: {
          approved_at: string
          approved_by: string | null
          channel: string
          id: string
          message_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by?: string | null
          channel: string
          id?: string
          message_id: string
        }
        Update: {
          approved_at?: string
          approved_by?: string | null
          channel?: string
          id?: string
          message_id?: string
        }
        Relationships: []
      }
      auto_reply_corrections: {
        Row: {
          channel: string
          contact_id: string | null
          corrected_reply: string
          created_at: string
          created_by: string | null
          id: string
          message_id: string | null
          original_message: string
          original_reply: string | null
          reason: string | null
          trainer_rule_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          contact_id?: string | null
          corrected_reply: string
          created_at?: string
          created_by?: string | null
          id?: string
          message_id?: string | null
          original_message: string
          original_reply?: string | null
          reason?: string | null
          trainer_rule_id?: string | null
          updated_at?: string
        }
        Update: {
          channel?: string
          contact_id?: string | null
          corrected_reply?: string
          created_at?: string
          created_by?: string | null
          id?: string
          message_id?: string | null
          original_message?: string
          original_reply?: string | null
          reason?: string | null
          trainer_rule_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_reply_corrections_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_reply_corrections_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_reply_corrections_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_reply_corrections_trainer_rule_id_fkey"
            columns: ["trainer_rule_id"]
            isOneToOne: false
            referencedRelation: "ai_trainer_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_reply_events: {
        Row: {
          action_taken: string
          conversation_id: string
          created_at: string
          id: string
          inbound_message_id: string | null
          knowledge_found: boolean | null
          knowledge_query: string | null
          menu_option: string | null
          reason: string | null
          template_used: string | null
        }
        ComputedFields: never
        Insert: {
          action_taken: string
          conversation_id: string
          created_at?: string
          id?: string
          inbound_message_id?: string | null
          knowledge_found?: boolean | null
          knowledge_query?: string | null
          menu_option?: string | null
          reason?: string | null
          template_used?: string | null
        }
        Update: {
          action_taken?: string
          conversation_id?: string
          created_at?: string
          id?: string
          inbound_message_id?: string | null
          knowledge_found?: boolean | null
          knowledge_query?: string | null
          menu_option?: string | null
          reason?: string | null
          template_used?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_reply_events_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_reply_optouts: {
        Row: {
          created_at: string
          created_by: string | null
          phone_normalized: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          phone_normalized: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          phone_normalized?: string
          reason?: string | null
        }
        Relationships: []
      }
      automations: {
        Row: {
          action_description: string
          active: boolean
          created_at: string
          created_by: string | null
          id: string
          last_run_at: string | null
          last_synced_at: string | null
          name: string
          run_count: number
          trigger_condition: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_description: string
          active?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          last_run_at?: string | null
          last_synced_at?: string | null
          name: string
          run_count?: number
          trigger_condition: string
          updated_at?: string
        }
        Update: {
          action_description?: string
          active?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          last_run_at?: string | null
          last_synced_at?: string | null
          name?: string
          run_count?: number
          trigger_condition?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      backlink_outreach_log: {
        Row: {
          body: string | null
          created_at: string
          direction: string | null
          event_type: string
          id: string
          metadata: NonNullable<Json>
          performed_by: string | null
          subject: string | null
          target_id: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          direction?: string | null
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          performed_by?: string | null
          subject?: string | null
          target_id: string
          template_id?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          direction?: string | null
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          performed_by?: string | null
          subject?: string | null
          target_id?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "backlink_outreach_log_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "backlink_targets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "backlink_outreach_log_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "backlink_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      backlink_targets: {
        Row: {
          approach: string | null
          assigned_to: string | null
          category: string | null
          contact_url: string | null
          created_at: string
          created_by: string | null
          domain: string | null
          domain_rating: number | null
          first_line_hook: string | null
          id: string
          is_deleted: boolean
          last_send_at: string | null
          name: string
          next_action_at: string | null
          notes: string | null
          published_url: string | null
          status: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          approach?: string | null
          assigned_to?: string | null
          category?: string | null
          contact_url?: string | null
          created_at?: string
          created_by?: string | null
          domain?: string | null
          domain_rating?: number | null
          first_line_hook?: string | null
          id?: string
          is_deleted?: boolean
          last_send_at?: string | null
          name: string
          next_action_at?: string | null
          notes?: string | null
          published_url?: string | null
          status?: string
          updated_at?: string
          url: string
        }
        Update: {
          approach?: string | null
          assigned_to?: string | null
          category?: string | null
          contact_url?: string | null
          created_at?: string
          created_by?: string | null
          domain?: string | null
          domain_rating?: number | null
          first_line_hook?: string | null
          id?: string
          is_deleted?: boolean
          last_send_at?: string | null
          name?: string
          next_action_at?: string | null
          notes?: string | null
          published_url?: string | null
          status?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      backlink_templates: {
        Row: {
          active: boolean
          body_tpl: string
          code: string
          created_at: string
          id: string
          name: string
          subject_tpl: string
          updated_at: string
          updated_by: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          body_tpl: string
          code: string
          created_at?: string
          id?: string
          name: string
          subject_tpl: string
          updated_at?: string
          updated_by?: string | null
          version?: number
        }
        Update: {
          active?: boolean
          body_tpl?: string
          code?: string
          created_at?: string
          id?: string
          name?: string
          subject_tpl?: string
          updated_at?: string
          updated_by?: string | null
          version?: number
        }
        Relationships: []
      }
      cadence_log: {
        Row: {
          contact_id: string
          error: string | null
          id: string
          message_preview: string | null
          provider_message_id: string | null
          sent_at: string
          sequence_key: string
          status: string
          step: number
          template_key: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          error?: string | null
          id?: string
          message_preview?: string | null
          provider_message_id?: string | null
          sent_at?: string
          sequence_key: string
          status?: string
          step: number
          template_key?: string | null
          variant_id?: string | null
        }
        Update: {
          contact_id?: string
          error?: string | null
          id?: string
          message_preview?: string | null
          provider_message_id?: string | null
          sent_at?: string
          sequence_key?: string
          status?: string
          step?: number
          template_key?: string | null
          variant_id?: string | null
        }
        Relationships: []
      }
      call_campaigns: {
        Row: {
          blocks: NonNullable<Json>
          created_at: string
          cutoff_at: string | null
          ends_at: string
          id: string
          is_active: boolean
          key: string
          name: string
          starts_at: string
          target_agreed: number
          target_conversations: number
          target_registrations: number
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocks?: NonNullable<Json>
          created_at?: string
          cutoff_at?: string | null
          ends_at: string
          id?: string
          is_active?: boolean
          key: string
          name: string
          starts_at: string
          target_agreed?: number
          target_conversations?: number
          target_registrations?: number
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          blocks?: NonNullable<Json>
          created_at?: string
          cutoff_at?: string | null
          ends_at?: string
          id?: string
          is_active?: boolean
          key?: string
          name?: string
          starts_at?: string
          target_agreed?: number
          target_conversations?: number
          target_registrations?: number
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      call_list_calls: {
        Row: {
          activity_id: string | null
          called_at: string
          campaign_key: string | null
          channel: string
          confirmed_under_vanto: boolean | null
          contact_id: string
          created_at: string
          follow_up_on: string | null
          id: string
          next_action: string | null
          note_appended: string | null
          notes: string | null
          outcome: string
          reminder_id: string | null
          tier_at_call: string | null
          undo_state: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          called_at?: string
          campaign_key?: string | null
          channel?: string
          confirmed_under_vanto?: boolean | null
          contact_id: string
          created_at?: string
          follow_up_on?: string | null
          id?: string
          next_action?: string | null
          note_appended?: string | null
          notes?: string | null
          outcome: string
          reminder_id?: string | null
          tier_at_call?: string | null
          undo_state?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Update: {
          activity_id?: string | null
          called_at?: string
          campaign_key?: string | null
          channel?: string
          confirmed_under_vanto?: boolean | null
          contact_id?: string
          created_at?: string
          follow_up_on?: string | null
          id?: string
          next_action?: string | null
          note_appended?: string | null
          notes?: string | null
          outcome?: string
          reminder_id?: string | null
          tier_at_call?: string | null
          undo_state?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_list_calls_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_list_calls_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      call_list_drafts: {
        Row: {
          approved_at: string | null
          approved_via: string | null
          body: string
          campaign_key: string | null
          contact_id: string
          created_at: string
          created_by: string
          id: string
          status: string
          tier: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_via?: string | null
          body: string
          campaign_key?: string | null
          contact_id: string
          created_at?: string
          created_by?: string
          id?: string
          status?: string
          tier?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          approved_at?: string | null
          approved_via?: string | null
          body?: string
          campaign_key?: string | null
          contact_id?: string
          created_at?: string
          created_by?: string
          id?: string
          status?: string
          tier?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_list_drafts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_list_drafts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      call_list_overrides: {
        Row: {
          contact_id: string
          created_at: string
          hidden: boolean
          hidden_reason: string | null
          id: string
          pinned: boolean
          tier_override: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          hidden?: boolean
          hidden_reason?: string | null
          id?: string
          pinned?: boolean
          tier_override?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          hidden?: boolean
          hidden_reason?: string | null
          id?: string
          pinned?: boolean
          tier_override?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_list_overrides_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_list_overrides_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      call_list_signals: {
        Row: {
          contact_id: string | null
          created_at: string
          detail: string | null
          id: string
          occurred_at: string
          phone_normalized: string | null
          signal_type: string
          source: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          occurred_at?: string
          phone_normalized?: string | null
          signal_type: string
          source?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          occurred_at?: string
          phone_normalized?: string | null
          signal_type?: string
          source?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_list_signals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_list_signals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_send_deferrals: {
        Row: {
          campaign: string
          deferrals: number
          escalated_at: string | null
          first_deferred_at: string
          last_deferred_at: string
          last_reason: string | null
          last_scope: string | null
          resolve_outcome: string | null
          resolved_at: string | null
          retry_at: string
          step: number | null
          subject_id: string
        }
        ComputedFields: never
        Insert: {
          campaign: string
          deferrals?: number
          escalated_at?: string | null
          first_deferred_at?: string
          last_deferred_at?: string
          last_reason?: string | null
          last_scope?: string | null
          resolve_outcome?: string | null
          resolved_at?: string | null
          retry_at: string
          step?: number | null
          subject_id: string
        }
        Update: {
          campaign?: string
          deferrals?: number
          escalated_at?: string | null
          first_deferred_at?: string
          last_deferred_at?: string
          last_reason?: string | null
          last_scope?: string | null
          resolve_outcome?: string | null
          resolved_at?: string | null
          retry_at?: string
          step?: number | null
          subject_id?: string
        }
        Relationships: []
      }
      client_nurture_campaigns: {
        Row: {
          active: boolean
          audience: string | null
          body_tpl: string
          cooldown_days: number
          created_at: string
          created_by: string | null
          id: string
          name: string
          subject_tpl: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          audience?: string | null
          body_tpl: string
          cooldown_days?: number
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          subject_tpl: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          audience?: string | null
          body_tpl?: string
          cooldown_days?: number
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          subject_tpl?: string
          updated_at?: string
        }
        Relationships: []
      }
      client_nurture_sends: {
        Row: {
          body: string
          campaign_id: string
          contact_email: string
          contact_id: string | null
          contact_name: string | null
          created_at: string
          error: string | null
          id: string
          performed_by: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          body: string
          campaign_id: string
          contact_email: string
          contact_id?: string | null
          contact_name?: string | null
          created_at?: string
          error?: string | null
          id?: string
          performed_by?: string | null
          status?: string
          subject: string
        }
        Update: {
          body?: string
          campaign_id?: string
          contact_email?: string
          contact_id?: string | null
          contact_name?: string | null
          created_at?: string
          error?: string | null
          id?: string
          performed_by?: string | null
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_nurture_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "client_nurture_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_activity: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          metadata: Json | null
          performed_by: string
          type: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          performed_by: string
          type: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          performed_by?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_activity_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_activity_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_tag_proposals: {
        Row: {
          based_on_message_id: string | null
          confidence: number | null
          contact_id: string
          created_at: string
          id: string
          proposed_intent: string | null
          proposed_source: string | null
          reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          run_id: string
          status: string
          would_verify: boolean
        }
        ComputedFields: never
        Insert: {
          based_on_message_id?: string | null
          confidence?: number | null
          contact_id: string
          created_at?: string
          id?: string
          proposed_intent?: string | null
          proposed_source?: string | null
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id: string
          status?: string
          would_verify?: boolean
        }
        Update: {
          based_on_message_id?: string | null
          confidence?: number | null
          contact_id?: string
          created_at?: string
          id?: string
          proposed_intent?: string | null
          proposed_source?: string | null
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string
          status?: string
          would_verify?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "contact_tag_proposals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_tag_proposals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_tags: {
        Row: {
          based_on_message_id: string | null
          confidence: number | null
          contact_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: string
          origin: string
          reason: string | null
          tag: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          based_on_message_id?: string | null
          confidence?: number | null
          contact_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind: string
          origin: string
          reason?: string | null
          tag: string
          updated_at?: string
        }
        Update: {
          based_on_message_id?: string | null
          confidence?: number | null
          contact_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          origin?: string
          reason?: string | null
          tag?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_tags_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_tags_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          assigned_to: string | null
          auto_reply_enabled: boolean
          avatar_url: string | null
          careful_handling: boolean
          city: string | null
          contact_category: string | null
          contact_confidence: string
          contact_source: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          demographics_asked_at: string | null
          demographics_captured_at: string | null
          do_not_contact: boolean
          do_not_contact_at: string | null
          do_not_contact_reason: string | null
          email: string | null
          first_name: string | null
          hub_contact_id: string | null
          hub_last_synced_at: string | null
          hub_version: number
          id: string
          intent_confidence: number | null
          intent_reason: string | null
          intent_tagged_at: string | null
          interest: Database["public"]["Enums"]["interest_level"]
          is_deleted: boolean
          last_conversation_summary: string | null
          last_conversation_summary_at: string | null
          last_distributor_invite_at: string | null
          last_group_invite_at: string | null
          last_inbound_at: string | null
          last_name: string | null
          last_opportunity_invite_at: string | null
          last_outbound_at: string | null
          last_outbound_provider: string | null
          last_sponsor_invite_at: string | null
          last_synced_at: string | null
          last_training_invite_at: string | null
          lead_type: Database["public"]["Enums"]["lead_type"]
          marketing_consent: boolean | null
          messenger_psid: string | null
          name: string
          name_needs_confirmation: boolean
          notes: string | null
          owner_user_id: string | null
          phone: string
          phone_normalized: string | null
          phone_raw: string | null
          primary_intent: string | null
          prospect_verified: boolean
          province: string | null
          source_tag: string | null
          stage_id: string | null
          tags: string[] | null
          temperature: Database["public"]["Enums"]["lead_temperature"]
          updated_at: string
          whatsapp_display_name: string | null
          whatsapp_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          auto_reply_enabled?: boolean
          avatar_url?: string | null
          careful_handling?: boolean
          city?: string | null
          contact_category?: string | null
          contact_confidence?: string
          contact_source?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          demographics_asked_at?: string | null
          demographics_captured_at?: string | null
          do_not_contact?: boolean
          do_not_contact_at?: string | null
          do_not_contact_reason?: string | null
          email?: string | null
          first_name?: string | null
          hub_contact_id?: string | null
          hub_last_synced_at?: string | null
          hub_version?: number
          id?: string
          intent_confidence?: number | null
          intent_reason?: string | null
          intent_tagged_at?: string | null
          interest?: Database["public"]["Enums"]["interest_level"]
          is_deleted?: boolean
          last_conversation_summary?: string | null
          last_conversation_summary_at?: string | null
          last_distributor_invite_at?: string | null
          last_group_invite_at?: string | null
          last_inbound_at?: string | null
          last_name?: string | null
          last_opportunity_invite_at?: string | null
          last_outbound_at?: string | null
          last_outbound_provider?: string | null
          last_sponsor_invite_at?: string | null
          last_synced_at?: string | null
          last_training_invite_at?: string | null
          lead_type?: Database["public"]["Enums"]["lead_type"]
          marketing_consent?: boolean | null
          messenger_psid?: string | null
          name: string
          name_needs_confirmation?: boolean
          notes?: string | null
          owner_user_id?: string | null
          phone: string
          phone_normalized?: string | null
          phone_raw?: string | null
          primary_intent?: string | null
          prospect_verified?: boolean
          province?: string | null
          source_tag?: string | null
          stage_id?: string | null
          tags?: string[] | null
          temperature?: Database["public"]["Enums"]["lead_temperature"]
          updated_at?: string
          whatsapp_display_name?: string | null
          whatsapp_id?: string | null
        }
        Update: {
          assigned_to?: string | null
          auto_reply_enabled?: boolean
          avatar_url?: string | null
          careful_handling?: boolean
          city?: string | null
          contact_category?: string | null
          contact_confidence?: string
          contact_source?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          demographics_asked_at?: string | null
          demographics_captured_at?: string | null
          do_not_contact?: boolean
          do_not_contact_at?: string | null
          do_not_contact_reason?: string | null
          email?: string | null
          first_name?: string | null
          hub_contact_id?: string | null
          hub_last_synced_at?: string | null
          hub_version?: number
          id?: string
          intent_confidence?: number | null
          intent_reason?: string | null
          intent_tagged_at?: string | null
          interest?: Database["public"]["Enums"]["interest_level"]
          is_deleted?: boolean
          last_conversation_summary?: string | null
          last_conversation_summary_at?: string | null
          last_distributor_invite_at?: string | null
          last_group_invite_at?: string | null
          last_inbound_at?: string | null
          last_name?: string | null
          last_opportunity_invite_at?: string | null
          last_outbound_at?: string | null
          last_outbound_provider?: string | null
          last_sponsor_invite_at?: string | null
          last_synced_at?: string | null
          last_training_invite_at?: string | null
          lead_type?: Database["public"]["Enums"]["lead_type"]
          marketing_consent?: boolean | null
          messenger_psid?: string | null
          name?: string
          name_needs_confirmation?: boolean
          notes?: string | null
          owner_user_id?: string | null
          phone?: string
          phone_normalized?: string | null
          phone_raw?: string | null
          primary_intent?: string | null
          prospect_verified?: boolean
          province?: string | null
          source_tag?: string | null
          stage_id?: string | null
          tags?: string[] | null
          temperature?: Database["public"]["Enums"]["lead_temperature"]
          updated_at?: string
          whatsapp_display_name?: string | null
          whatsapp_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      content_audit_log: {
        Row: {
          actor: string | null
          at: string
          detail: Json | null
          event: string
          id: number
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          at?: string
          detail?: Json | null
          event: string
          id?: number
        }
        Update: {
          actor?: string | null
          at?: string
          detail?: Json | null
          event?: string
          id?: number
        }
        Relationships: []
      }
      content_deliveries: {
        Row: {
          attempts: number
          channel: string
          content_item_id: string
          created_at: string
          destination_jid: string | null
          destination_name: string
          id: string
          idempotency_key: string
          last_error: string | null
          order_index: number
          planned_at: string
          post_id: string | null
          provider_message_id: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          channel?: string
          content_item_id: string
          created_at?: string
          destination_jid?: string | null
          destination_name: string
          id?: string
          idempotency_key: string
          last_error?: string | null
          order_index: number
          planned_at: string
          post_id?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          attempts?: number
          channel?: string
          content_item_id?: string
          created_at?: string
          destination_jid?: string | null
          destination_name?: string
          id?: string
          idempotency_key?: string
          last_error?: string | null
          order_index?: number
          planned_at?: string
          post_id?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_deliveries_content_item_id_fkey"
            columns: ["content_item_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_distributions: {
        Row: {
          confidence: string
          content_item_id: string
          content_version: number | null
          distributed_at: string | null
          evidence_ref: string
          group_jid: string
          group_name: string | null
          id: string
          note: string | null
          origin: string
          recorded_at: string
          recorded_by: string
          retract_reason: string | null
          retracted_at: string | null
          retracted_by: string | null
          statement: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          confidence: string
          content_item_id: string
          content_version?: number | null
          distributed_at?: string | null
          evidence_ref: string
          group_jid: string
          group_name?: string | null
          id?: string
          note?: string | null
          origin: string
          recorded_at?: string
          recorded_by: string
          retract_reason?: string | null
          retracted_at?: string | null
          retracted_by?: string | null
          statement?: string | null
          status: string
        }
        Update: {
          confidence?: string
          content_item_id?: string
          content_version?: number | null
          distributed_at?: string | null
          evidence_ref?: string
          group_jid?: string
          group_name?: string | null
          id?: string
          note?: string | null
          origin?: string
          recorded_at?: string
          recorded_by?: string
          retract_reason?: string | null
          retracted_at?: string | null
          retracted_by?: string | null
          statement?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_distributions_content_item_id_fkey"
            columns: ["content_item_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_items: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          body: string
          body_sha256: string
          created_at: string
          held: boolean
          held_at: string | null
          held_reason: string | null
          id: string
          kind: string
          rejected_reason: string | null
          source_changed: boolean
          source_changed_at: string | null
          source_checksum: string | null
          source_slug: string | null
          source_system: string | null
          source_updated_at: string | null
          status: string
          submitted_at: string | null
          title: string
          version: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          body: string
          body_sha256: string
          created_at?: string
          held?: boolean
          held_at?: string | null
          held_reason?: string | null
          id?: string
          kind?: string
          rejected_reason?: string | null
          source_changed?: boolean
          source_changed_at?: string | null
          source_checksum?: string | null
          source_slug?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          status?: string
          submitted_at?: string | null
          title: string
          version?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          body?: string
          body_sha256?: string
          created_at?: string
          held?: boolean
          held_at?: string | null
          held_reason?: string | null
          id?: string
          kind?: string
          rejected_reason?: string | null
          source_changed?: boolean
          source_changed_at?: string | null
          source_checksum?: string | null
          source_slug?: string | null
          source_system?: string | null
          source_updated_at?: string | null
          status?: string
          submitted_at?: string | null
          title?: string
          version?: number
        }
        Relationships: []
      }
      conversations: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          last_inbound_at: string | null
          last_message: string | null
          last_message_at: string | null
          last_outbound_at: string | null
          last_synced_at: string | null
          owner_user_id: string | null
          page_id: string | null
          status: Database["public"]["Enums"]["comm_status"]
          unread_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          last_inbound_at?: string | null
          last_message?: string | null
          last_message_at?: string | null
          last_outbound_at?: string | null
          last_synced_at?: string | null
          owner_user_id?: string | null
          page_id?: string | null
          status?: Database["public"]["Enums"]["comm_status"]
          unread_count?: number
          updated_at?: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          last_inbound_at?: string | null
          last_message?: string | null
          last_message_at?: string | null
          last_outbound_at?: string | null
          last_synced_at?: string | null
          owner_user_id?: string | null
          page_id?: string | null
          status?: Database["public"]["Enums"]["comm_status"]
          unread_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_partner_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          retrieval_meta: Json | null
          role: string
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          retrieval_meta?: Json | null
          role: string
          thread_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          retrieval_meta?: Json | null
          role?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_partner_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "crm_partner_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_partner_threads: {
        Row: {
          archived: boolean
          created_at: string
          id: string
          last_message_at: string
          pinned: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string
          id?: string
          last_message_at?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          id?: string
          last_message_at?: string
          pinned?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_send_counter: {
        Row: {
          cap_reached_at: string | null
          count: number
          send_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cap_reached_at?: string | null
          count?: number
          send_date: string
          updated_at?: string
        }
        Update: {
          cap_reached_at?: string | null
          count?: number
          send_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      demographics_recovery_phone_locks: {
        Row: {
          contact_id: string | null
          phone_normalized: string
          provider_message_id: string | null
          reason: string | null
          reserved_at: string
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          phone_normalized: string
          provider_message_id?: string | null
          reason?: string | null
          reserved_at?: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          contact_id?: string | null
          phone_normalized?: string
          provider_message_id?: string | null
          reason?: string | null
          reserved_at?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "demographics_recovery_phone_locks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demographics_recovery_phone_locks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      facebook_page_connections: {
        Row: {
          connected_at: string
          id: string
          last_webhook_confirmed_at: string | null
          page_access_token: string
          page_id: string
          page_name: string | null
          status: string
          token_expires_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connected_at?: string
          id?: string
          last_webhook_confirmed_at?: string | null
          page_access_token: string
          page_id: string
          page_name?: string | null
          status?: string
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          connected_at?: string
          id?: string
          last_webhook_confirmed_at?: string | null
          page_access_token?: string
          page_id?: string
          page_name?: string | null
          status?: string
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fb_comments: {
        Row: {
          comment_text: string | null
          commenter_name: string | null
          commenter_psid: string | null
          created_time: string | null
          fb_comment_id: string
          fb_post_id: string | null
          fetched_at: string
          id: string
          owner_user_id: string | null
          page_id: string | null
          parent_comment_id: string | null
          raw_payload: Json | null
          replied: boolean
          replied_at: string | null
          reply_text: string | null
          verb: string
        }
        ComputedFields: never
        Insert: {
          comment_text?: string | null
          commenter_name?: string | null
          commenter_psid?: string | null
          created_time?: string | null
          fb_comment_id: string
          fb_post_id?: string | null
          fetched_at?: string
          id?: string
          owner_user_id?: string | null
          page_id?: string | null
          parent_comment_id?: string | null
          raw_payload?: Json | null
          replied?: boolean
          replied_at?: string | null
          reply_text?: string | null
          verb?: string
        }
        Update: {
          comment_text?: string | null
          commenter_name?: string | null
          commenter_psid?: string | null
          created_time?: string | null
          fb_comment_id?: string
          fb_post_id?: string | null
          fetched_at?: string
          id?: string
          owner_user_id?: string | null
          page_id?: string | null
          parent_comment_id?: string | null
          raw_payload?: Json | null
          replied?: boolean
          replied_at?: string | null
          reply_text?: string | null
          verb?: string
        }
        Relationships: [
          {
            foreignKeyName: "fb_comments_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fb_dispatch_log: {
        Row: {
          created_at: string
          error: string | null
          fb_generated_post_id: string
          id: string
          provider_message_id: string | null
          scheduled_group_post_id: string | null
          status: string
          target_group_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          fb_generated_post_id: string
          id?: string
          provider_message_id?: string | null
          scheduled_group_post_id?: string | null
          status?: string
          target_group_id?: string | null
        }
        Update: {
          created_at?: string
          error?: string | null
          fb_generated_post_id?: string
          id?: string
          provider_message_id?: string | null
          scheduled_group_post_id?: string | null
          status?: string
          target_group_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fb_dispatch_log_fb_generated_post_id_fkey"
            columns: ["fb_generated_post_id"]
            isOneToOne: false
            referencedRelation: "fb_generated_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      fb_generated_posts: {
        Row: {
          ai_model: string | null
          ai_safety_flags: Json | null
          approved_at: string | null
          approved_by: string | null
          body: string
          created_at: string
          fb_source_post_id: string
          id: string
          status: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          ai_safety_flags?: Json | null
          approved_at?: string | null
          approved_by?: string | null
          body: string
          created_at?: string
          fb_source_post_id: string
          id?: string
          status?: string
          variant: string
        }
        Update: {
          ai_model?: string | null
          ai_safety_flags?: Json | null
          approved_at?: string | null
          approved_by?: string | null
          body?: string
          created_at?: string
          fb_source_post_id?: string
          id?: string
          status?: string
          variant?: string
        }
        Relationships: [
          {
            foreignKeyName: "fb_generated_posts_fb_source_post_id_fkey"
            columns: ["fb_source_post_id"]
            isOneToOne: false
            referencedRelation: "fb_source_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      fb_outbound_posts: {
        Row: {
          created_at: string
          fb_post_id: string | null
          graph_error: Json | null
          id: string
          image_url: string | null
          message: string
          page_id: string
          page_name: string | null
          permalink_url: string | null
          published_at: string | null
          scheduled_publish_time: string | null
          source: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fb_post_id?: string | null
          graph_error?: Json | null
          id?: string
          image_url?: string | null
          message: string
          page_id: string
          page_name?: string | null
          permalink_url?: string | null
          published_at?: string | null
          scheduled_publish_time?: string | null
          source?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          fb_post_id?: string | null
          graph_error?: Json | null
          id?: string
          image_url?: string | null
          message?: string
          page_id?: string
          page_name?: string | null
          permalink_url?: string | null
          published_at?: string | null
          scheduled_publish_time?: string | null
          source?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      fb_source_posts: {
        Row: {
          attachments: Json | null
          fb_post_id: string
          fetched_at: string
          id: string
          owner_user_id: string | null
          permalink_url: string | null
          posted_at: string | null
          raw_message: string | null
          source_ref: string | null
          source_type: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          fb_post_id: string
          fetched_at?: string
          id?: string
          owner_user_id?: string | null
          permalink_url?: string | null
          posted_at?: string | null
          raw_message?: string | null
          source_ref?: string | null
          source_type?: string
        }
        Update: {
          attachments?: Json | null
          fb_post_id?: string
          fetched_at?: string
          id?: string
          owner_user_id?: string | null
          permalink_url?: string | null
          posted_at?: string | null
          raw_message?: string | null
          source_ref?: string | null
          source_type?: string
        }
        Relationships: []
      }
      fb_token_alerts: {
        Row: {
          created_at: string
          days_elapsed: number | null
          graph_ok: boolean | null
          id: string
          message: string
          resolved: boolean
          resolved_at: string | null
          severity: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days_elapsed?: number | null
          graph_ok?: boolean | null
          id?: string
          message: string
          resolved?: boolean
          resolved_at?: string | null
          severity: string
        }
        Update: {
          created_at?: string
          days_elapsed?: number | null
          graph_ok?: boolean | null
          id?: string
          message?: string
          resolved?: boolean
          resolved_at?: string | null
          severity?: string
        }
        Relationships: []
      }
      followup_logs: {
        Row: {
          contact_id: string
          conversation_id: string | null
          created_at: string
          delivery: string
          error: string | null
          id: string
          intent_state: string | null
          message_text: string | null
          missed_inquiry_id: string | null
          outcome: string | null
          phone: string | null
          provider_message_id: string | null
          send_mode: string
          step_number: number | null
          template_id: string | null
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          conversation_id?: string | null
          created_at?: string
          delivery?: string
          error?: string | null
          id?: string
          intent_state?: string | null
          message_text?: string | null
          missed_inquiry_id?: string | null
          outcome?: string | null
          phone?: string | null
          provider_message_id?: string | null
          send_mode: string
          step_number?: number | null
          template_id?: string | null
          topic?: string | null
        }
        Update: {
          contact_id?: string
          conversation_id?: string | null
          created_at?: string
          delivery?: string
          error?: string | null
          id?: string
          intent_state?: string | null
          message_text?: string | null
          missed_inquiry_id?: string | null
          outcome?: string | null
          phone?: string | null
          provider_message_id?: string | null
          send_mode?: string
          step_number?: number | null
          template_id?: string | null
          topic?: string | null
        }
        Relationships: []
      }
      followup_templates: {
        Row: {
          created_at: string
          delay_hours: number
          enabled: boolean
          id: string
          intent_state: string
          notes: string | null
          send_mode: string
          step_number: number
          template_text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delay_hours: number
          enabled?: boolean
          id?: string
          intent_state: string
          notes?: string | null
          send_mode?: string
          step_number: number
          template_text: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          delay_hours?: number
          enabled?: boolean
          id?: string
          intent_state?: string
          notes?: string | null
          send_mode?: string
          step_number?: number
          template_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      google_contacts_tokens: {
        Row: {
          access_token: string | null
          created_at: string
          google_email: string | null
          id: string
          last_pull_at: string | null
          last_push_at: string | null
          refresh_token: string | null
          scope: string | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          created_at?: string
          google_email?: string | null
          id?: string
          last_pull_at?: string | null
          last_push_at?: string | null
          refresh_token?: string | null
          scope?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string | null
          created_at?: string
          google_email?: string | null
          id?: string
          last_pull_at?: string | null
          last_push_at?: string | null
          refresh_token?: string | null
          scope?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      group_admin_actions: {
        Row: {
          action_type: string
          error: string | null
          finished_at: string | null
          group_jid: string | null
          group_name: string | null
          id: string
          performed_by: string | null
          result: NonNullable<Json>
          send_activity_attempted: boolean
          started_at: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          error?: string | null
          finished_at?: string | null
          group_jid?: string | null
          group_name?: string | null
          id?: string
          performed_by?: string | null
          result?: NonNullable<Json>
          send_activity_attempted?: boolean
          started_at?: string
        }
        Update: {
          action_type?: string
          error?: string | null
          finished_at?: string | null
          group_jid?: string | null
          group_name?: string | null
          id?: string
          performed_by?: string | null
          result?: NonNullable<Json>
          send_activity_attempted?: boolean
          started_at?: string
        }
        Relationships: []
      }
      group_data_quality_snapshots: {
        Row: {
          created_at: string
          group_jid: string
          id: string
          matched_members: number | null
          placeholder_name_count: number | null
          real_name_count: number | null
          snapshot_date: string
          total_members: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_jid: string
          id?: string
          matched_members?: number | null
          placeholder_name_count?: number | null
          real_name_count?: number | null
          snapshot_date?: string
          total_members?: number | null
        }
        Update: {
          created_at?: string
          group_jid?: string
          id?: string
          matched_members?: number | null
          placeholder_name_count?: number | null
          real_name_count?: number | null
          snapshot_date?: string
          total_members?: number | null
        }
        Relationships: []
      }
      group_dm_pilot_batches: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          group_jid: string
          id: string
          member_ids: string[]
          message_body: string | null
          notes: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          group_jid: string
          id?: string
          member_ids?: string[]
          message_body?: string | null
          notes?: string | null
          status?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          group_jid?: string
          id?: string
          member_ids?: string[]
          message_body?: string | null
          notes?: string | null
          status?: string
        }
        Relationships: []
      }
      group_dm_pilot_sends: {
        Row: {
          batch_id: string | null
          contact_id: string | null
          created_at: string
          delivery_checked_at: string | null
          error_detail: string | null
          id: string
          member_id: string | null
          phone_normalized: string | null
          provider_message_id: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          contact_id?: string | null
          created_at?: string
          delivery_checked_at?: string | null
          error_detail?: string | null
          id?: string
          member_id?: string | null
          phone_normalized?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          batch_id?: string | null
          contact_id?: string | null
          created_at?: string
          delivery_checked_at?: string | null
          error_detail?: string | null
          id?: string
          member_id?: string | null
          phone_normalized?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_dm_pilot_sends_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "group_dm_pilot_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_dm_pilot_sends_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_group_members"
            referencedColumns: ["id"]
          },
        ]
      }
      group_engagement_digests: {
        Row: {
          created_at: string
          digest_date: string
          digest_text: string | null
          group_jid: string
          id: string
          message_count: number
          raw_stats: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          digest_date?: string
          digest_text?: string | null
          group_jid: string
          id?: string
          message_count?: number
          raw_stats?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          digest_date?: string
          digest_text?: string | null
          group_jid?: string
          id?: string
          message_count?: number
          raw_stats?: NonNullable<Json>
        }
        Relationships: []
      }
      group_engagement_strategies: {
        Row: {
          created_at: string
          group_jid: string
          id: string
          raw_stats: Json | null
          strategy_text: string | null
          week_of: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_jid: string
          id?: string
          raw_stats?: Json | null
          strategy_text?: string | null
          week_of?: string
        }
        Update: {
          created_at?: string
          group_jid?: string
          id?: string
          raw_stats?: Json | null
          strategy_text?: string | null
          week_of?: string
        }
        Relationships: []
      }
      group_guard_actions: {
        Row: {
          action: string
          created_at: string
          deleted_count: number
          group_jid: string
          id: string
          incident_bucket: number
          mode: string
          phone: string
          raw: Json | null
          reason: string
          removed_ok: boolean | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          deleted_count?: number
          group_jid: string
          id?: string
          incident_bucket?: number
          mode: string
          phone: string
          raw?: Json | null
          reason: string
          removed_ok?: boolean | null
        }
        Update: {
          action?: string
          created_at?: string
          deleted_count?: number
          group_jid?: string
          id?: string
          incident_bucket?: number
          mode?: string
          phone?: string
          raw?: Json | null
          reason?: string
          removed_ok?: boolean | null
        }
        Relationships: []
      }
      group_guard_alert_failures: {
        Row: {
          alert_text: string | null
          created_at: string
          detail: string | null
          group_jid: string | null
          http_status: number | null
          id: number
          reason: string
          target_phone: string | null
        }
        ComputedFields: never
        Insert: {
          alert_text?: string | null
          created_at?: string
          detail?: string | null
          group_jid?: string | null
          http_status?: number | null
          id?: number
          reason: string
          target_phone?: string | null
        }
        Update: {
          alert_text?: string | null
          created_at?: string
          detail?: string | null
          group_jid?: string | null
          http_status?: number | null
          id?: number
          reason?: string
          target_phone?: string | null
        }
        Relationships: []
      }
      group_health_reports: {
        Row: {
          created_at: string
          group_id: string | null
          group_jid: string | null
          group_name: string | null
          id: string
          report: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id?: string | null
          group_jid?: string | null
          group_name?: string | null
          id?: string
          report?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          group_id?: string | null
          group_jid?: string | null
          group_name?: string | null
          id?: string
          report?: NonNullable<Json>
        }
        Relationships: []
      }
      group_reply_throttle: {
        Row: {
          created_at: string
          group_jid: string
          id: string
          last_reply_at: string
          reply_count: number
          sender_phone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_jid: string
          id?: string
          last_reply_at?: string
          reply_count?: number
          sender_phone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          group_jid?: string
          id?: string
          last_reply_at?: string
          reply_count?: number
          sender_phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      group_welcome_sequences: {
        Row: {
          contact_id: string | null
          created_at: string
          email_captured: string | null
          error_detail: string | null
          group_jid: string | null
          id: string
          joined_at: string | null
          last_step_sent_at: string | null
          member_id: string | null
          name_capture_attempts: number
          name_captured: string | null
          phone_normalized: string | null
          status: string
          step: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          created_at?: string
          email_captured?: string | null
          error_detail?: string | null
          group_jid?: string | null
          id?: string
          joined_at?: string | null
          last_step_sent_at?: string | null
          member_id?: string | null
          name_capture_attempts?: number
          name_captured?: string | null
          phone_normalized?: string | null
          status?: string
          step?: number
          updated_at?: string
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          email_captured?: string | null
          error_detail?: string | null
          group_jid?: string | null
          id?: string
          joined_at?: string | null
          last_step_sent_at?: string | null
          member_id?: string | null
          name_capture_attempts?: number
          name_captured?: string | null
          phone_normalized?: string | null
          status?: string
          step?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_welcome_sequences_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: true
            referencedRelation: "whatsapp_group_members"
            referencedColumns: ["id"]
          },
        ]
      }
      hot_lead_alerts: {
        Row: {
          alert_channel: string | null
          alert_error: string | null
          alert_sid: string | null
          alert_status: string
          contact_id: string
          conversation_id: string | null
          created_at: string
          deduped_against: string | null
          id: string
          message_snippet: string | null
          phone_normalized: string | null
          primary_intent: string
          signals: NonNullable<Json>
          temperature_score: number
        }
        ComputedFields: never
        Insert: {
          alert_channel?: string | null
          alert_error?: string | null
          alert_sid?: string | null
          alert_status?: string
          contact_id: string
          conversation_id?: string | null
          created_at?: string
          deduped_against?: string | null
          id?: string
          message_snippet?: string | null
          phone_normalized?: string | null
          primary_intent: string
          signals?: NonNullable<Json>
          temperature_score: number
        }
        Update: {
          alert_channel?: string | null
          alert_error?: string | null
          alert_sid?: string | null
          alert_status?: string
          contact_id?: string
          conversation_id?: string | null
          created_at?: string
          deduped_against?: string | null
          id?: string
          message_snippet?: string | null
          phone_normalized?: string | null
          primary_intent?: string
          signals?: NonNullable<Json>
          temperature_score?: number
        }
        Relationships: []
      }
      hub_outbox: {
        Row: {
          attempts: number
          contact_id: string
          created_at: string
          hub_contact_id: string | null
          id: string
          last_error: string | null
          op: string
          payload: NonNullable<Json>
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          contact_id: string
          created_at?: string
          hub_contact_id?: string | null
          id?: string
          last_error?: string | null
          op: string
          payload: NonNullable<Json>
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          contact_id?: string
          created_at?: string
          hub_contact_id?: string | null
          id?: string
          last_error?: string | null
          op?: string
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      hub_sync_state: {
        Row: {
          id: string
          last_pulled_at: string | null
          last_since: string | null
          meta: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          last_pulled_at?: string | null
          last_since?: string | null
          meta?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          id?: string
          last_pulled_at?: string | null
          last_since?: string | null
          meta?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      integration_settings: {
        Row: {
          id: string
          key: string
          last_synced_at: string | null
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          last_synced_at?: string | null
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Update: {
          id?: string
          key?: string
          last_synced_at?: string | null
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          last_synced_at: string | null
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          last_synced_at?: string | null
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          last_synced_at?: string | null
          status?: string
          token?: string
        }
        Relationships: []
      }
      knowledge_chunks: {
        Row: {
          chunk_index: number
          chunk_text: string
          created_at: string
          file_id: string
          id: string
          search_vector: unknown
          token_count: number | null
        }
        ComputedFields: never
        Insert: {
          chunk_index: number
          chunk_text: string
          created_at?: string
          file_id: string
          id?: string
          search_vector?: unknown
          token_count?: number | null
        }
        Update: {
          chunk_index?: number
          chunk_text?: string
          created_at?: string
          file_id?: string
          id?: string
          search_vector?: unknown
          token_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_chunks_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "knowledge_files"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_files: {
        Row: {
          collection: string
          created_at: string
          created_by: string | null
          effective_date: string | null
          expiry_date: string | null
          file_name: string
          id: string
          mode: string
          status: string
          storage_path: string | null
          tags: string[] | null
          title: string
          updated_at: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          collection: string
          created_at?: string
          created_by?: string | null
          effective_date?: string | null
          expiry_date?: string | null
          file_name: string
          id?: string
          mode?: string
          status?: string
          storage_path?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          version?: number | null
        }
        Update: {
          collection?: string
          created_at?: string
          created_by?: string | null
          effective_date?: string | null
          expiry_date?: string | null
          file_name?: string
          id?: string
          mode?: string
          status?: string
          storage_path?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          version?: number | null
        }
        Relationships: []
      }
      lead_call_summaries: {
        Row: {
          contact_id: string
          generated_at: string
          last_message_at: string | null
          message_count: number
          model: string | null
          summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          generated_at?: string
          last_message_at?: string | null
          message_count?: number
          model?: string | null
          summary: NonNullable<Json>
        }
        Update: {
          contact_id?: string
          generated_at?: string
          last_message_at?: string | null
          message_count?: number
          model?: string | null
          summary?: NonNullable<Json>
        }
        Relationships: []
      }
      learning_metrics: {
        Row: {
          agent_id: string | null
          avg_response_time_minutes: number | null
          calls_booked: number | null
          created_at: string
          follow_ups_completed: number | null
          id: string
          lead_type: string | null
          recommendations: Json | null
          sales_closed: number | null
          source: string | null
          stage_movements: number | null
          suggestions_accepted: number | null
          suggestions_rejected: number | null
          total_conversations: number | null
          total_messages_received: number | null
          total_messages_sent: number | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          avg_response_time_minutes?: number | null
          calls_booked?: number | null
          created_at?: string
          follow_ups_completed?: number | null
          id?: string
          lead_type?: string | null
          recommendations?: Json | null
          sales_closed?: number | null
          source?: string | null
          stage_movements?: number | null
          suggestions_accepted?: number | null
          suggestions_rejected?: number | null
          total_conversations?: number | null
          total_messages_received?: number | null
          total_messages_sent?: number | null
          week_start: string
        }
        Update: {
          agent_id?: string | null
          avg_response_time_minutes?: number | null
          calls_booked?: number | null
          created_at?: string
          follow_ups_completed?: number | null
          id?: string
          lead_type?: string | null
          recommendations?: Json | null
          sales_closed?: number | null
          source?: string | null
          stage_movements?: number | null
          suggestions_accepted?: number | null
          suggestions_rejected?: number | null
          total_conversations?: number | null
          total_messages_received?: number | null
          total_messages_sent?: number | null
          week_start?: string
        }
        Relationships: []
      }
      level_one_whitelist: {
        Row: {
          added_at: string
          added_by: string | null
          id: string
          member_id: string | null
          name: string | null
          phone_normalized: string
          revoked_at: string | null
          revoked_by: string | null
          revoked_reason: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          id?: string
          member_id?: string | null
          name?: string | null
          phone_normalized: string
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_reason?: string | null
          source?: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          id?: string
          member_id?: string | null
          name?: string | null
          phone_normalized?: string
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_reason?: string | null
          source?: string
        }
        Relationships: []
      }
      maytapi_auto_reply_log: {
        Row: {
          confidence: number | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          decision: string
          id: string
          inbound_message_id: string | null
          inbound_text: string | null
          intent: string | null
          intent_reason: string | null
          mode: string
          needs_human: boolean
          provider_message_id: string | null
          reply_body: string | null
          reviewed_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          decision: string
          id?: string
          inbound_message_id?: string | null
          inbound_text?: string | null
          intent?: string | null
          intent_reason?: string | null
          mode?: string
          needs_human?: boolean
          provider_message_id?: string | null
          reply_body?: string | null
          reviewed_at?: string | null
          user_id?: string | null
        }
        Update: {
          confidence?: number | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          decision?: string
          id?: string
          inbound_message_id?: string | null
          inbound_text?: string | null
          intent?: string | null
          intent_reason?: string | null
          mode?: string
          needs_human?: boolean
          provider_message_id?: string | null
          reply_body?: string | null
          reviewed_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maytapi_auto_reply_log_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maytapi_auto_reply_log_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      maytapi_cap_holds: {
        Row: {
          first_held_at: string
          hold_reason: string
          last_held_at: string
          post_id: string
          release_outcome: string | null
          released_at: string | null
        }
        ComputedFields: never
        Insert: {
          first_held_at?: string
          hold_reason?: string
          last_held_at?: string
          post_id: string
          release_outcome?: string | null
          released_at?: string | null
        }
        Update: {
          first_held_at?: string
          hold_reason?: string
          last_held_at?: string
          post_id?: string
          release_outcome?: string | null
          released_at?: string | null
        }
        Relationships: []
      }
      maytapi_delivery_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_status: string
          attempt_count: number
          created_at: string
          failure_reason: string | null
          id: string
          phone_ping_status: string | null
          phone_pinged: boolean
          scheduled_post_id: string
          target_group_jid: string | null
          target_group_name: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_status?: string
          attempt_count?: number
          created_at?: string
          failure_reason?: string | null
          id?: string
          phone_ping_status?: string | null
          phone_pinged?: boolean
          scheduled_post_id: string
          target_group_jid?: string | null
          target_group_name: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_status?: string
          attempt_count?: number
          created_at?: string
          failure_reason?: string | null
          id?: string
          phone_ping_status?: string | null
          phone_pinged?: boolean
          scheduled_post_id?: string
          target_group_jid?: string | null
          target_group_name?: string
        }
        Relationships: []
      }
      maytapi_inbound_unmatched: {
        Row: {
          created_at: string | null
          id: string
          last_body_preview: string | null
          last_seen_at: string | null
          linked_contact_id: string | null
          message_count: number | null
          phone_e164: string | null
          phone_hash: string
          phone_last4: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          last_body_preview?: string | null
          last_seen_at?: string | null
          linked_contact_id?: string | null
          message_count?: number | null
          phone_e164?: string | null
          phone_hash: string
          phone_last4?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_body_preview?: string | null
          last_seen_at?: string | null
          linked_contact_id?: string | null
          message_count?: number | null
          phone_e164?: string | null
          phone_hash?: string
          phone_last4?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      maytapi_messages: {
        Row: {
          body: string | null
          body_preview: string | null
          contact_id: string | null
          conversation_key: string | null
          created_at: string | null
          direction: string
          id: string
          maytapi_message_id: string
          media_type: string | null
          media_url: string | null
          phone_e164: string | null
          phone_hash: string
          phone_last4: string | null
          raw: Json | null
          received_at: string | null
          routed_to_user_id: string | null
          status: string | null
          user_id: string
          zazi_action_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          body_preview?: string | null
          contact_id?: string | null
          conversation_key?: string | null
          created_at?: string | null
          direction: string
          id?: string
          maytapi_message_id: string
          media_type?: string | null
          media_url?: string | null
          phone_e164?: string | null
          phone_hash: string
          phone_last4?: string | null
          raw?: Json | null
          received_at?: string | null
          routed_to_user_id?: string | null
          status?: string | null
          user_id: string
          zazi_action_id?: string | null
        }
        Update: {
          body?: string | null
          body_preview?: string | null
          contact_id?: string | null
          conversation_key?: string | null
          created_at?: string | null
          direction?: string
          id?: string
          maytapi_message_id?: string
          media_type?: string | null
          media_url?: string | null
          phone_e164?: string | null
          phone_hash?: string
          phone_last4?: string | null
          raw?: Json | null
          received_at?: string | null
          routed_to_user_id?: string | null
          status?: string | null
          user_id?: string
          zazi_action_id?: string | null
        }
        Relationships: []
      }
      maytapi_send_ledger: {
        Row: {
          dedupe_key: string | null
          destination: string | null
          detail: string | null
          finalized_at: string | null
          id: string
          ref_id: string | null
          ref_table: string | null
          reserved_at: string
          route: string
          sast_day: string
          status: string
        }
        ComputedFields: never
        Insert: {
          dedupe_key?: string | null
          destination?: string | null
          detail?: string | null
          finalized_at?: string | null
          id?: string
          ref_id?: string | null
          ref_table?: string | null
          reserved_at?: string
          route: string
          sast_day: string
          status?: string
        }
        Update: {
          dedupe_key?: string | null
          destination?: string | null
          detail?: string | null
          finalized_at?: string | null
          id?: string
          ref_id?: string | null
          ref_table?: string | null
          reserved_at?: string
          route?: string
          sast_day?: string
          status?: string
        }
        Relationships: []
      }
      message_limits: {
        Row: {
          contact_id: string
          count_24h: number
          count_5min: number
          updated_at: string
          window_24h_start: string
          window_5min_start: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          count_24h?: number
          count_5min?: number
          updated_at?: string
          window_24h_start?: string
          window_5min_start?: string
        }
        Update: {
          contact_id?: string
          count_24h?: number
          count_5min?: number
          updated_at?: string
          window_24h_start?: string
          window_5min_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_limits_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_limits_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      message_variants: {
        Row: {
          content: string
          created_at: string
          enabled: boolean
          id: string
          notes: string | null
          template_key: string
          updated_at: string
          variant_label: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          enabled?: boolean
          id?: string
          notes?: string | null
          template_key: string
          updated_at?: string
          variant_label: string
          weight?: number
        }
        Update: {
          content?: string
          created_at?: string
          enabled?: boolean
          id?: string
          notes?: string | null
          template_key?: string
          updated_at?: string
          variant_label?: string
          weight?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          delivered_at: string | null
          error: string | null
          id: string
          is_outbound: boolean
          last_synced_at: string | null
          message_type: Database["public"]["Enums"]["message_type"]
          provider: string | null
          provider_message_id: string | null
          read_at: string | null
          routed_to_user_id: string | null
          sent_by: string | null
          status: Database["public"]["Enums"]["message_status"] | null
          status_raw: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          id?: string
          is_outbound?: boolean
          last_synced_at?: string | null
          message_type?: Database["public"]["Enums"]["message_type"]
          provider?: string | null
          provider_message_id?: string | null
          read_at?: string | null
          routed_to_user_id?: string | null
          sent_by?: string | null
          status?: Database["public"]["Enums"]["message_status"] | null
          status_raw?: string | null
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          id?: string
          is_outbound?: boolean
          last_synced_at?: string | null
          message_type?: Database["public"]["Enums"]["message_type"]
          provider?: string | null
          provider_message_id?: string | null
          read_at?: string | null
          routed_to_user_id?: string | null
          sent_by?: string | null
          status?: Database["public"]["Enums"]["message_status"] | null
          status_raw?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      missed_inquiries: {
        Row: {
          attempts: NonNullable<Json>
          auto_followup_enabled: boolean
          cadence: string
          channel: string
          contact_id: string
          conversation_id: string | null
          created_at: string
          current_step: number
          flagged_at: string
          flagged_reason: string
          id: string
          intent_state: string | null
          last_error: string | null
          last_inbound_at: string | null
          last_inbound_snippet: string | null
          next_send_at: string | null
          send_mode: string
          status: string
          topic: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: NonNullable<Json>
          auto_followup_enabled?: boolean
          cadence?: string
          channel?: string
          contact_id: string
          conversation_id?: string | null
          created_at?: string
          current_step?: number
          flagged_at?: string
          flagged_reason?: string
          id?: string
          intent_state?: string | null
          last_error?: string | null
          last_inbound_at?: string | null
          last_inbound_snippet?: string | null
          next_send_at?: string | null
          send_mode?: string
          status?: string
          topic?: string | null
          updated_at?: string
        }
        Update: {
          attempts?: NonNullable<Json>
          auto_followup_enabled?: boolean
          cadence?: string
          channel?: string
          contact_id?: string
          conversation_id?: string | null
          created_at?: string
          current_step?: number
          flagged_at?: string
          flagged_reason?: string
          id?: string
          intent_state?: string | null
          last_error?: string | null
          last_inbound_at?: string | null
          last_inbound_snippet?: string | null
          next_send_at?: string | null
          send_mode?: string
          status?: string
          topic?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      momentum_frames: {
        Row: {
          frame: string
        }
        ComputedFields: never
        Insert: {
          frame: string
        }
        Update: {
          frame?: string
        }
        Relationships: []
      }
      momentum_group_verifications: {
        Row: {
          confirmed_member_count: number
          created_at: string
          group_jid: string
          group_name: string
          hub_member_count: number
          id: string
          status: string
          tolerance: number
          verified_by: string
        }
        ComputedFields: never
        Insert: {
          confirmed_member_count: number
          created_at?: string
          group_jid: string
          group_name: string
          hub_member_count: number
          id?: string
          status: string
          tolerance: number
          verified_by: string
        }
        Update: {
          confirmed_member_count?: number
          created_at?: string
          group_jid?: string
          group_name?: string
          hub_member_count?: number
          id?: string
          status?: string
          tolerance?: number
          verified_by?: string
        }
        Relationships: []
      }
      momentum_source_articles: {
        Row: {
          checksum: string
          plain_text: string
          raw_content: string
          received_at: string
          source_slug: string
          source_system: string
          source_updated_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          checksum: string
          plain_text: string
          raw_content: string
          received_at?: string
          source_slug: string
          source_system?: string
          source_updated_at: string
          title: string
        }
        Update: {
          checksum?: string
          plain_text?: string
          raw_content?: string
          received_at?: string
          source_slug?: string
          source_system?: string
          source_updated_at?: string
          title?: string
        }
        Relationships: []
      }
      option_b_audit_log: {
        Row: {
          attempt_outcome: string
          channel: string
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          delivery_status: string
          error_code: string | null
          error_message: string | null
          governance_flags: NonNullable<Json>
          id: string
          message_preview: string | null
          message_text: string | null
          operating_mode: string
          phone_normalized: string | null
          provider_message_id: string | null
          reason_allowed: string | null
          safety_checks_passed: NonNullable<Json>
          template_id: string | null
          template_label: string | null
          trigger_type: string
        }
        ComputedFields: never
        Insert: {
          attempt_outcome?: string
          channel: string
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          delivery_status?: string
          error_code?: string | null
          error_message?: string | null
          governance_flags?: NonNullable<Json>
          id?: string
          message_preview?: string | null
          message_text?: string | null
          operating_mode?: string
          phone_normalized?: string | null
          provider_message_id?: string | null
          reason_allowed?: string | null
          safety_checks_passed?: NonNullable<Json>
          template_id?: string | null
          template_label?: string | null
          trigger_type: string
        }
        Update: {
          attempt_outcome?: string
          channel?: string
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          delivery_status?: string
          error_code?: string | null
          error_message?: string | null
          governance_flags?: NonNullable<Json>
          id?: string
          message_preview?: string | null
          message_text?: string | null
          operating_mode?: string
          phone_normalized?: string | null
          provider_message_id?: string | null
          reason_allowed?: string | null
          safety_checks_passed?: NonNullable<Json>
          template_id?: string | null
          template_label?: string | null
          trigger_type?: string
        }
        Relationships: []
      }
      parked_item_reviews: {
        Row: {
          action: string
          admin_user_id: string
          campaign: string
          decided_at: string
          evidence: string
          evidence_source: string
          id: string
          idempotency_key: string
          ledger_id: string | null
          outcome: string
          result: NonNullable<Json>
          resume_at: string | null
          state_after: NonNullable<Json>
          state_before: NonNullable<Json>
          subject_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_user_id: string
          campaign: string
          decided_at?: string
          evidence: string
          evidence_source: string
          id?: string
          idempotency_key: string
          ledger_id?: string | null
          outcome: string
          result: NonNullable<Json>
          resume_at?: string | null
          state_after: NonNullable<Json>
          state_before: NonNullable<Json>
          subject_id: string
        }
        Update: {
          action?: string
          admin_user_id?: string
          campaign?: string
          decided_at?: string
          evidence?: string
          evidence_source?: string
          id?: string
          idempotency_key?: string
          ledger_id?: string | null
          outcome?: string
          result?: NonNullable<Json>
          resume_at?: string | null
          state_after?: NonNullable<Json>
          state_before?: NonNullable<Json>
          subject_id?: string
        }
        Relationships: []
      }
      pipeline_stages: {
        Row: {
          color: string | null
          created_at: string
          id: string
          last_synced_at: string | null
          name: string
          stage_order: number
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          last_synced_at?: string | null
          name: string
          stage_order?: number
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          last_synced_at?: string | null
          name?: string
          stage_order?: number
        }
        Relationships: []
      }
      plan_meetings: {
        Row: {
          attendees: NonNullable<Json>
          created_at: string
          description: string | null
          end_time: string | null
          id: string
          is_done: boolean
          location: string | null
          notes: string | null
          project_id: string | null
          start_time: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendees?: NonNullable<Json>
          created_at?: string
          description?: string | null
          end_time?: string | null
          id?: string
          is_done?: boolean
          location?: string | null
          notes?: string | null
          project_id?: string | null
          start_time: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendees?: NonNullable<Json>
          created_at?: string
          description?: string | null
          end_time?: string | null
          id?: string
          is_done?: boolean
          location?: string | null
          notes?: string | null
          project_id?: string | null
          start_time?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      plan_notes: {
        Row: {
          content: string | null
          created_at: string
          id: string
          links_json: NonNullable<Json>
          note_date: string
          structure_json: NonNullable<Json>
          structured_mode: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          links_json?: NonNullable<Json>
          note_date?: string
          structure_json?: NonNullable<Json>
          structured_mode?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          links_json?: NonNullable<Json>
          note_date?: string
          structure_json?: NonNullable<Json>
          structured_mode?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      plan_reminders: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_done: boolean
          kairos_ref: string | null
          project_id: string | null
          reminder_time: string
          source: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_done?: boolean
          kairos_ref?: string | null
          project_id?: string | null
          reminder_time: string
          source?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_done?: boolean
          kairos_ref?: string | null
          project_id?: string | null
          reminder_time?: string
          source?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      plan_tasks: {
        Row: {
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          estimated_minutes: number | null
          id: string
          kairos_ref: string | null
          order_index: number
          priority: string
          project_id: string | null
          source: string
          source_ref: Json | null
          start_date: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          estimated_minutes?: number | null
          id?: string
          kairos_ref?: string | null
          order_index?: number
          priority?: string
          project_id?: string | null
          source?: string
          source_ref?: Json | null
          start_date?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          estimated_minutes?: number | null
          id?: string
          kairos_ref?: string | null
          order_index?: number
          priority?: string
          project_id?: string | null
          source?: string
          source_ref?: Json | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      playbooks: {
        Row: {
          approved: boolean | null
          category: string
          content: string
          conversion_count: number | null
          created_at: string
          created_by: string | null
          id: string
          title: string
          updated_at: string
          usage_count: number | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          approved?: boolean | null
          category: string
          content: string
          conversion_count?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          title: string
          updated_at?: string
          usage_count?: number | null
          version?: number | null
        }
        Update: {
          approved?: boolean | null
          category?: string
          content?: string
          conversion_count?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          title?: string
          updated_at?: string
          usage_count?: number | null
          version?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          inbox_default_view: string
          is_active: boolean
          last_synced_at: string | null
          maytapi_phone_number: string | null
          maytapi_routing_mode: string
          phone: string | null
          removed_from_team_at: string | null
          twilio_phone_number: string | null
          twilio_routing_mode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          inbox_default_view?: string
          is_active?: boolean
          last_synced_at?: string | null
          maytapi_phone_number?: string | null
          maytapi_routing_mode?: string
          phone?: string | null
          removed_from_team_at?: string | null
          twilio_phone_number?: string | null
          twilio_routing_mode?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          inbox_default_view?: string
          is_active?: boolean
          last_synced_at?: string | null
          maytapi_phone_number?: string | null
          maytapi_routing_mode?: string
          phone?: string | null
          removed_from_team_at?: string | null
          twilio_phone_number?: string | null
          twilio_routing_mode?: string
          updated_at?: string
        }
        Relationships: []
      }
      prospect_cadence_state: {
        Row: {
          completed_at: string | null
          contact_id: string
          created_at: string
          current_step: number
          id: string
          last_sent_at: string | null
          meta: NonNullable<Json>
          next_send_at: string | null
          pause_reason: string | null
          sequence_key: string
          started_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          contact_id: string
          created_at?: string
          current_step?: number
          id?: string
          last_sent_at?: string | null
          meta?: NonNullable<Json>
          next_send_at?: string | null
          pause_reason?: string | null
          sequence_key?: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          contact_id?: string
          created_at?: string
          current_step?: number
          id?: string
          last_sent_at?: string | null
          meta?: NonNullable<Json>
          next_send_at?: string | null
          pause_reason?: string | null
          sequence_key?: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      prospect_invite_touches: {
        Row: {
          contact_id: string
          created_at: string
          error_reason: string | null
          id: string
          message_body: string
          phone_normalized: string
          provider_message_id: string | null
          stage_days: number
          status: string
          touch_number: number
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          error_reason?: string | null
          id?: string
          message_body: string
          phone_normalized: string
          provider_message_id?: string | null
          stage_days: number
          status?: string
          touch_number: number
        }
        Update: {
          contact_id?: string
          created_at?: string
          error_reason?: string | null
          id?: string
          message_body?: string
          phone_normalized?: string
          provider_message_id?: string | null
          stage_days?: number
          status?: string
          touch_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "prospect_invite_touches_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "call_list_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_invite_touches_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      prospector_approval_audit: {
        Row: {
          admin_user: string | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          draft_id: string | null
          failure_reason: string | null
          id: string
          metadata: NonNullable<Json>
          outcome: string
          provider_message_id: string | null
          status_after: string | null
          status_before: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          draft_id?: string | null
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          outcome: string
          provider_message_id?: string | null
          status_after?: string | null
          status_before?: string | null
        }
        Update: {
          admin_user?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          draft_id?: string | null
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          outcome?: string
          provider_message_id?: string | null
          status_after?: string | null
          status_before?: string | null
        }
        Relationships: []
      }
      prospector_damage_audit: {
        Row: {
          contact_id: string
          contact_name: string | null
          contact_phone: string | null
          contact_source: string | null
          conversation_id: string
          created_at: string
          damage_score: string
          dictated_at: string | null
          duplicate_messages: boolean
          duplicate_outbound: number
          first_outbound_snippet: string | null
          had_aplgo_header: boolean
          had_local_number: boolean
          had_proof_url: boolean
          had_shop_link: boolean
          handled_at: string | null
          handled_by: string | null
          id: string
          inbound_total: number
          intent: string
          interest_topic: string | null
          last_inbound_at: string | null
          last_inbound_snippet: string | null
          last_outbound_at: string | null
          last_outbound_snippet: string | null
          manually_sent_at: string | null
          name_confirmed_at: string | null
          name_known: boolean
          outbound_24h: number
          outbound_total: number
          premature_money_push: boolean
          price_leak_detected: boolean
          price_leak_text: string | null
          recommended_action: string | null
          recoverable: boolean
          recovery_angle: string | null
          recovery_draft: string | null
          recovery_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          scanned_at: string
          temperature: string
          updated_at: string
          vanto_step_in: boolean
          vcard_saved_at: string | null
          weak_first_touch: boolean
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          contact_name?: string | null
          contact_phone?: string | null
          contact_source?: string | null
          conversation_id: string
          created_at?: string
          damage_score?: string
          dictated_at?: string | null
          duplicate_messages?: boolean
          duplicate_outbound?: number
          first_outbound_snippet?: string | null
          had_aplgo_header?: boolean
          had_local_number?: boolean
          had_proof_url?: boolean
          had_shop_link?: boolean
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          inbound_total?: number
          intent?: string
          interest_topic?: string | null
          last_inbound_at?: string | null
          last_inbound_snippet?: string | null
          last_outbound_at?: string | null
          last_outbound_snippet?: string | null
          manually_sent_at?: string | null
          name_confirmed_at?: string | null
          name_known?: boolean
          outbound_24h?: number
          outbound_total?: number
          premature_money_push?: boolean
          price_leak_detected?: boolean
          price_leak_text?: string | null
          recommended_action?: string | null
          recoverable?: boolean
          recovery_angle?: string | null
          recovery_draft?: string | null
          recovery_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scanned_at?: string
          temperature?: string
          updated_at?: string
          vanto_step_in?: boolean
          vcard_saved_at?: string | null
          weak_first_touch?: boolean
        }
        Update: {
          contact_id?: string
          contact_name?: string | null
          contact_phone?: string | null
          contact_source?: string | null
          conversation_id?: string
          created_at?: string
          damage_score?: string
          dictated_at?: string | null
          duplicate_messages?: boolean
          duplicate_outbound?: number
          first_outbound_snippet?: string | null
          had_aplgo_header?: boolean
          had_local_number?: boolean
          had_proof_url?: boolean
          had_shop_link?: boolean
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          inbound_total?: number
          intent?: string
          interest_topic?: string | null
          last_inbound_at?: string | null
          last_inbound_snippet?: string | null
          last_outbound_at?: string | null
          last_outbound_snippet?: string | null
          manually_sent_at?: string | null
          name_confirmed_at?: string | null
          name_known?: boolean
          outbound_24h?: number
          outbound_total?: number
          premature_money_push?: boolean
          price_leak_detected?: boolean
          price_leak_text?: string | null
          recommended_action?: string | null
          recoverable?: boolean
          recovery_angle?: string | null
          recovery_draft?: string | null
          recovery_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scanned_at?: string
          temperature?: string
          updated_at?: string
          vanto_step_in?: boolean
          vcard_saved_at?: string | null
          weak_first_touch?: boolean
        }
        Relationships: []
      }
      reactivation_campaign_recipients: {
        Row: {
          attempts: number
          batch_label: string | null
          contact_id: string | null
          created_at: string
          delivered_at: string | null
          email: string | null
          error: string | null
          expired_on: string | null
          first_name: string | null
          graduated_at: string | null
          id: string
          last_attempt_at: string | null
          member_id: string | null
          name: string
          notes: string | null
          phone_normalized: string
          provider_message_id: string | null
          rank: string | null
          read_at: string | null
          replied_at: string | null
          reply_preview: string | null
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          batch_label?: string | null
          contact_id?: string | null
          created_at?: string
          delivered_at?: string | null
          email?: string | null
          error?: string | null
          expired_on?: string | null
          first_name?: string | null
          graduated_at?: string | null
          id?: string
          last_attempt_at?: string | null
          member_id?: string | null
          name: string
          notes?: string | null
          phone_normalized: string
          provider_message_id?: string | null
          rank?: string | null
          read_at?: string | null
          replied_at?: string | null
          reply_preview?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          batch_label?: string | null
          contact_id?: string | null
          created_at?: string
          delivered_at?: string | null
          email?: string | null
          error?: string | null
          expired_on?: string | null
          first_name?: string | null
          graduated_at?: string | null
          id?: string
          last_attempt_at?: string | null
          member_id?: string | null
          name?: string
          notes?: string | null
          phone_normalized?: string
          provider_message_id?: string | null
          rank?: string | null
          read_at?: string | null
          replied_at?: string | null
          reply_preview?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      reactivation_campaign_replies: {
        Row: {
          body: string
          created_at: string
          id: string
          phone_normalized: string
          provider_message_id: string | null
          received_at: string
          recipient_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          phone_normalized: string
          provider_message_id?: string | null
          received_at?: string
          recipient_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          phone_normalized?: string
          provider_message_id?: string | null
          received_at?: string
          recipient_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reactivation_campaign_replies_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "reactivation_campaign_recipients"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_group_posts: {
        Row: {
          attempt_count: number
          created_at: string
          failure_reason: string | null
          fallback_message: string | null
          fb_generated_post_id: string | null
          id: string
          image_url: string | null
          last_attempt_at: string | null
          message_content: string
          preview_checked_at: string | null
          preview_image_url: string | null
          preview_status: string | null
          provider_message_id: string | null
          revived_at: string | null
          revived_from: string | null
          scheduled_at: string
          source: string
          status: string
          target_group_jid: string | null
          target_group_name: string
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          created_at?: string
          failure_reason?: string | null
          fallback_message?: string | null
          fb_generated_post_id?: string | null
          id?: string
          image_url?: string | null
          last_attempt_at?: string | null
          message_content: string
          preview_checked_at?: string | null
          preview_image_url?: string | null
          preview_status?: string | null
          provider_message_id?: string | null
          revived_at?: string | null
          revived_from?: string | null
          scheduled_at: string
          source?: string
          status?: string
          target_group_jid?: string | null
          target_group_name: string
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          attempt_count?: number
          created_at?: string
          failure_reason?: string | null
          fallback_message?: string | null
          fb_generated_post_id?: string | null
          id?: string
          image_url?: string | null
          last_attempt_at?: string | null
          message_content?: string
          preview_checked_at?: string | null
          preview_image_url?: string | null
          preview_status?: string | null
          provider_message_id?: string | null
          revived_at?: string | null
          revived_from?: string | null
          scheduled_at?: string
          source?: string
          status?: string
          target_group_jid?: string | null
          target_group_name?: string
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_group_posts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sign_and_win_outreach_recipients: {
        Row: {
          attempts: number
          batch_label: string | null
          contact_id: string | null
          created_at: string
          custom_message: string | null
          delivered_at: string | null
          email: string | null
          error: string | null
          first_name: string | null
          id: string
          last_attempt_at: string | null
          member_id: string | null
          name: string | null
          notes: string | null
          phone_normalized: string | null
          provider_message_id: string | null
          rank: string | null
          read_at: string | null
          replied_at: string | null
          reply_preview: string | null
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          batch_label?: string | null
          contact_id?: string | null
          created_at?: string
          custom_message?: string | null
          delivered_at?: string | null
          email?: string | null
          error?: string | null
          first_name?: string | null
          id?: string
          last_attempt_at?: string | null
          member_id?: string | null
          name?: string | null
          notes?: string | null
          phone_normalized?: string | null
          provider_message_id?: string | null
          rank?: string | null
          read_at?: string | null
          replied_at?: string | null
          reply_preview?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          batch_label?: string | null
          contact_id?: string | null
          created_at?: string
          custom_message?: string | null
          delivered_at?: string | null
          email?: string | null
          error?: string | null
          first_name?: string | null
          id?: string
          last_attempt_at?: string | null
          member_id?: string | null
          name?: string | null
          notes?: string | null
          phone_normalized?: string | null
          provider_message_id?: string | null
          rank?: string | null
          read_at?: string | null
          replied_at?: string | null
          reply_preview?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      sync_runs: {
        Row: {
          errors: string[]
          finished_at: string | null
          id: string
          last_synced_at: string | null
          skipped: number
          source: string
          started_at: string
          synced: number
          total: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          errors?: string[]
          finished_at?: string | null
          id?: string
          last_synced_at?: string | null
          skipped?: number
          source: string
          started_at?: string
          synced?: number
          total?: number
          user_id?: string | null
        }
        Update: {
          errors?: string[]
          finished_at?: string | null
          id?: string
          last_synced_at?: string | null
          skipped?: number
          source?: string
          started_at?: string
          synced?: number
          total?: number
          user_id?: string | null
        }
        Relationships: []
      }
      system_logs: {
        Row: {
          context: Json | null
          created_at: string
          event: string
          id: string
          level: string
          message: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          event: string
          id?: string
          level?: string
          message?: string | null
          source: string
        }
        Update: {
          context?: Json | null
          created_at?: string
          event?: string
          id?: string
          level?: string
          message?: string | null
          source?: string
        }
        Relationships: []
      }
      user_ai_settings: {
        Row: {
          api_key_encrypted: string | null
          created_at: string
          is_enabled: boolean
          key_last4: string | null
          model: string | null
          provider: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key_encrypted?: string | null
          created_at?: string
          is_enabled?: boolean
          key_last4?: string | null
          model?: string | null
          provider?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key_encrypted?: string | null
          created_at?: string
          is_enabled?: boolean
          key_last4?: string | null
          model?: string | null
          provider?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_brand_settings: {
        Row: {
          brand_name: string | null
          created_at: string
          facebook_page_url: string | null
          shop_url: string | null
          updated_at: string
          user_id: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          brand_name?: string | null
          created_at?: string
          facebook_page_url?: string | null
          shop_url?: string | null
          updated_at?: string
          user_id: string
          website_url?: string | null
        }
        Update: {
          brand_name?: string | null
          created_at?: string
          facebook_page_url?: string | null
          shop_url?: string | null
          updated_at?: string
          user_id?: string
          website_url?: string | null
        }
        Relationships: []
      }
      user_maytapi_accounts: {
        Row: {
          api_token: string
          connected_at: string
          created_at: string
          display_phone_e164: string | null
          is_active: boolean
          last_verified_at: string | null
          notes: string | null
          phone_id: string
          product_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_token: string
          connected_at?: string
          created_at?: string
          display_phone_e164?: string | null
          is_active?: boolean
          last_verified_at?: string | null
          notes?: string | null
          phone_id: string
          product_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_token?: string
          connected_at?: string
          created_at?: string
          display_phone_e164?: string | null
          is_active?: boolean
          last_verified_at?: string | null
          notes?: string | null
          phone_id?: string
          product_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          last_synced_at: string | null
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_synced_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          id?: string
          last_synced_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: []
      }
      variant_assignments: {
        Row: {
          assigned_at: string
          contact_id: string
          id: string
          outcome: string
          resolved_at: string | null
          template_key: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          contact_id: string
          id?: string
          outcome?: string
          resolved_at?: string | null
          template_key: string
          variant_id: string
        }
        Update: {
          assigned_at?: string
          contact_id?: string
          id?: string
          outcome?: string
          resolved_at?: string | null
          template_key?: string
          variant_id?: string
        }
        Relationships: []
      }
      voice_diary_entries: {
        Row: {
          content: string
          created_at: string
          deleted_at: string | null
          extracted_intents: Json | null
          id: string
          is_pinned: boolean
          linked_project_ids: string[] | null
          mood: string | null
          source_type: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          deleted_at?: string | null
          extracted_intents?: Json | null
          id?: string
          is_pinned?: boolean
          linked_project_ids?: string[] | null
          mood?: string | null
          source_type?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          deleted_at?: string | null
          extracted_intents?: Json | null
          id?: string
          is_pinned?: boolean
          linked_project_ids?: string[] | null
          mood?: string | null
          source_type?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      webhook_debug: {
        Row: {
          body: string | null
          headers: Json | null
          id: string
          logged_at: string | null
          method: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          headers?: Json | null
          id?: string
          logged_at?: string | null
          method?: string | null
        }
        Update: {
          body?: string | null
          headers?: Json | null
          id?: string
          logged_at?: string | null
          method?: string | null
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          action: string
          attempts: number
          created_at: string
          dead_lettered_at: string | null
          delivered_at: string | null
          direction: string
          error: string | null
          event_type: string | null
          id: string
          last_attempt_at: string | null
          last_status_code: number | null
          last_synced_at: string | null
          max_attempts: number
          next_retry_at: string | null
          payload: Json | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          action: string
          attempts?: number
          created_at?: string
          dead_lettered_at?: string | null
          delivered_at?: string | null
          direction?: string
          error?: string | null
          event_type?: string | null
          id?: string
          last_attempt_at?: string | null
          last_status_code?: number | null
          last_synced_at?: string | null
          max_attempts?: number
          next_retry_at?: string | null
          payload?: Json | null
          source: string
          status?: string
        }
        Update: {
          action?: string
          attempts?: number
          created_at?: string
          dead_lettered_at?: string | null
          delivered_at?: string | null
          direction?: string
          error?: string | null
          event_type?: string | null
          id?: string
          last_attempt_at?: string | null
          last_status_code?: number | null
          last_synced_at?: string | null
          max_attempts?: number
          next_retry_at?: string | null
          payload?: Json | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      webhook_idempotency_keys: {
        Row: {
          action: string
          created_at: string
          id: string
          idempotency_key: string
          payload_hash: string | null
          response: Json | null
          status_code: number | null
          user_identity: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          idempotency_key: string
          payload_hash?: string | null
          response?: Json | null
          status_code?: number | null
          user_identity?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          idempotency_key?: string
          payload_hash?: string | null
          response?: Json | null
          status_code?: number | null
          user_identity?: string | null
        }
        Relationships: []
      }
      webhook_rate_limit_buckets: {
        Row: {
          id: string
          identity: string
          request_count: number | null
          scope: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          identity: string
          request_count?: number | null
          scope: string
          window_start: string
        }
        Update: {
          id?: string
          identity?: string
          request_count?: number | null
          scope?: string
          window_start?: string
        }
        Relationships: []
      }
      whatsapp_group_member_snapshots: {
        Row: {
          created_at: string
          group_jid: string
          id: string
          phone_normalized: string
          snapshot_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_jid: string
          id?: string
          phone_normalized: string
          snapshot_at?: string
        }
        Update: {
          created_at?: string
          group_jid?: string
          id?: string
          phone_normalized?: string
          snapshot_at?: string
        }
        Relationships: []
      }
      whatsapp_group_members: {
        Row: {
          classification: string | null
          contact_id: string | null
          crm_last_activity_at: string | null
          evidence: NonNullable<Json>
          first_seen_at: string
          group_jid: string
          id: string
          last_scanned_at: string
          last_seen_in_group_status: string
          left_detected_at: string | null
          phone_normalized: string
          role: string | null
        }
        ComputedFields: never
        Insert: {
          classification?: string | null
          contact_id?: string | null
          crm_last_activity_at?: string | null
          evidence?: NonNullable<Json>
          first_seen_at?: string
          group_jid: string
          id?: string
          last_scanned_at?: string
          last_seen_in_group_status?: string
          left_detected_at?: string | null
          phone_normalized: string
          role?: string | null
        }
        Update: {
          classification?: string | null
          contact_id?: string | null
          crm_last_activity_at?: string | null
          evidence?: NonNullable<Json>
          first_seen_at?: string
          group_jid?: string
          id?: string
          last_scanned_at?: string
          last_seen_in_group_status?: string
          left_detected_at?: string | null
          phone_normalized?: string
          role?: string | null
        }
        Relationships: []
      }
      whatsapp_group_membership_anomalies: {
        Row: {
          affected_count: number
          affected_phones: NonNullable<Json>
          anomaly_type: string
          created_at: string
          detected_at: string
          group_jid: string
          id: string
          pct_affected: number
          reason: string | null
          reviewed: boolean
          total_members: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affected_count?: number
          affected_phones?: NonNullable<Json>
          anomaly_type?: string
          created_at?: string
          detected_at?: string
          group_jid: string
          id?: string
          pct_affected?: number
          reason?: string | null
          reviewed?: boolean
          total_members?: number
          updated_at?: string
        }
        Update: {
          affected_count?: number
          affected_phones?: NonNullable<Json>
          anomaly_type?: string
          created_at?: string
          detected_at?: string
          group_jid?: string
          id?: string
          pct_affected?: number
          reason?: string | null
          reviewed?: boolean
          total_members?: number
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_group_membership_events: {
        Row: {
          created_at: string
          event_time: string
          event_type: string
          group_jid: string
          id: string
          member_name: string | null
          member_phone: string
          raw_payload: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_time?: string
          event_type: string
          group_jid: string
          id?: string
          member_name?: string | null
          member_phone: string
          raw_payload?: Json | null
        }
        Update: {
          created_at?: string
          event_time?: string
          event_type?: string
          group_jid?: string
          id?: string
          member_name?: string | null
          member_phone?: string
          raw_payload?: Json | null
        }
        Relationships: []
      }
      whatsapp_group_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          enabled: boolean
          group_id: string
          group_label: string
          id: string
          notes: string | null
          register_link: string
          sponsor_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          group_id: string
          group_label: string
          id?: string
          notes?: string | null
          register_link: string
          sponsor_code: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          group_id?: string
          group_label?: string
          id?: string
          notes?: string | null
          register_link?: string
          sponsor_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_groups: {
        Row: {
          auto_reply_enabled: boolean
          created_at: string
          dedup_at: string | null
          dedup_note: string | null
          duplicate_of: string | null
          emergency_engagement: boolean
          group_jid: string | null
          group_name: string
          id: string
          is_active: boolean
          require_mention: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_reply_enabled?: boolean
          created_at?: string
          dedup_at?: string | null
          dedup_note?: string | null
          duplicate_of?: string | null
          emergency_engagement?: boolean
          group_jid?: string | null
          group_name: string
          id?: string
          is_active?: boolean
          require_mention?: boolean
          user_id: string
        }
        Update: {
          auto_reply_enabled?: boolean
          created_at?: string
          dedup_at?: string | null
          dedup_note?: string | null
          duplicate_of?: string | null
          emergency_engagement?: boolean
          group_jid?: string | null
          group_name?: string
          id?: string
          is_active?: boolean
          require_mention?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_groups_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      workflows: {
        Row: {
          active: boolean
          contact_count: number
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          last_synced_at: string | null
          name: string
          steps: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          contact_count?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          last_synced_at?: string | null
          name: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          active?: boolean
          contact_count?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          last_synced_at?: string | null
          name?: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflows_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      zazi_actions: {
        Row: {
          action_type: string
          auto_applied: boolean
          confidence: number
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          created_by: string | null
          created_by_label: string
          evidence: NonNullable<Json>
          id: string
          message_id: string | null
          phone_normalized: string | null
          proposed_diff: NonNullable<Json>
          requires_review: boolean
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          risk_level: string
          status: string
          triage_state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          auto_applied?: boolean
          confidence?: number
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          created_by_label?: string
          evidence?: NonNullable<Json>
          id?: string
          message_id?: string | null
          phone_normalized?: string | null
          proposed_diff?: NonNullable<Json>
          requires_review?: boolean
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_level?: string
          status?: string
          triage_state?: string
          updated_at?: string
        }
        Update: {
          action_type?: string
          auto_applied?: boolean
          confidence?: number
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          created_by_label?: string
          evidence?: NonNullable<Json>
          id?: string
          message_id?: string | null
          phone_normalized?: string | null
          proposed_diff?: NonNullable<Json>
          requires_review?: boolean
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_level?: string
          status?: string
          triage_state?: string
          updated_at?: string
        }
        Relationships: []
      }
      zazi_sync_jobs: {
        Row: {
          attempts: number
          created_at: string
          entity_id: string | null
          entity_type: string
          error: string | null
          finished_at: string | null
          id: string
          payload: Json | null
          response_body_snippet: string | null
          response_code: number | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          entity_id?: string | null
          entity_type: string
          error?: string | null
          finished_at?: string | null
          id?: string
          payload?: Json | null
          response_body_snippet?: string | null
          response_code?: number | null
          status?: string
          user_id?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          payload?: Json | null
          response_body_snippet?: string | null
          response_code?: number | null
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      call_list_cards: {
        Row: {
          called_today: boolean | null
          city: string | null
          exclusion_reason: string | null
          first_inquiry: string | null
          first_name: string | null
          follow_up_due: boolean | null
          follow_up_on: string | null
          has_summary: boolean | null
          hidden: boolean | null
          id: string | null
          intent_reason: string | null
          interest: string | null
          last_call_at: string | null
          last_call_outcome: string | null
          last_inbound_at: string | null
          last_inbound_preview: string | null
          last_name: string | null
          last_outbound_at: string | null
          lead_type: string | null
          membership_interest: boolean | null
          msg_count: number | null
          name: string | null
          notes: string | null
          phone: string | null
          phone_normalized: string | null
          pinned: boolean | null
          primary_intent: string | null
          prospect_verified: boolean | null
          province: string | null
          signals: Json | null
          source_tag: string | null
          temperature: string | null
          tier: string | null
          tier_rank: number | null
          tier_reason: string | null
          unanswered_inbound: boolean | null
        }
        ComputedFields: never
        Relationships: []
      }
      maytapi_held_sends_v: {
        Row: {
          deferrals: number | null
          destination: string | null
          first_held_at: string | null
          item_status: string | null
          kind: string | null
          last_held_at: string | null
          reason: string | null
          retry_at: string | null
          scheduled_at: string | null
          source: string | null
          subject_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      momentum_delivery_status_v: {
        Row: {
          attempts: number | null
          delivery_id: string | null
          delivery_status: string | null
          destination_name: string | null
          earliest_next_after_others: string | null
          item_status: string | null
          last_error: string | null
          planned_at: string | null
          source_changed: boolean | null
          source_slug: string | null
          title: string | null
          version: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      approve_content_item: {
        Args: { p_approver: string; p_expected_sha: string; p_item: string }
        Returns: number
      }
      call_campaign_scorecard: {
        Args: { _campaign_key?: string }
        Returns: Json
      }
      can_admin_conversation: {
        Args: { _conversation_id: string }
        Returns: boolean
      }
      claim_ai_suggestion_for_send: {
        Args: { _id: string; _user: string }
        Returns: {
          claimed: boolean
          prior_status: string
        }[]
      }
      disable_april_flash_sale_rule: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      draft_teaching_from_source: {
        Args: { p_actor?: string; p_parts: Json; p_slug: string }
        Returns: string
      }
      finalize_maytapi_send: {
        Args: { p_detail?: string; p_id: string; p_outcome: string }
        Returns: undefined
      }
      flag_source_change: {
        Args: {
          p_actor?: string
          p_new_checksum: string
          p_new_updated_at: string
          p_source_slug: string
        }
        Returns: number
      }
      get_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["user_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hold_content_item: {
        Args: { p_actor?: string; p_item: string; p_reason: string }
        Returns: number
      }
      is_admin_or_super_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_foreign_owned_contact: {
        Args: { _contact_id: string }
        Returns: boolean
      }
      is_private_agent_contact: {
        Args: { _assigned_to: string; _contact_id: string; _created_by: string }
        Returns: boolean
      }
      log_call_sheet_call: {
        Args: {
          _campaign_key?: string
          _channel?: string
          _confirmed_under_vanto?: boolean
          _contact_id: string
          _follow_up_on?: string
          _next_action?: string
          _notes?: string
          _outcome: string
          _source?: string
        }
        Returns: Json
      }
      mark_demographics_recovery_phone_sent: {
        Args: { p_phone_normalized: string; p_provider_message_id?: string }
        Returns: undefined
      }
      momentum_allow_group: {
        Args: { p_actor: string; p_jid: string }
        Returns: boolean
      }
      momentum_create_content: {
        Args: {
          p_actor: string
          p_body: string
          p_dry_run: boolean
          p_expected_sha: string
          p_kind: string
          p_source_number: number
          p_title: string
        }
        Returns: Json
      }
      momentum_distribution_coverage: {
        Args: Record<PropertyKey, never>
        Returns: {
          first_at: string
          group_jid: string
          group_name: string
          hub_sent_posts: number
          inbound_messages: number
          last_at: string
          outbound_messages: number
        }[]
      }
      momentum_group_candidates: {
        Args: { p_query: string }
        Returns: {
          allowed: boolean
          group_jid: string
          group_name: string
          hub_member_count: number
          verified: boolean
        }[]
      }
      momentum_import_reference: {
        Args: {
          p_actor: string
          p_client?: string
          p_dry_run?: boolean
          p_expected_batch_sha?: string
          p_items: Json
        }
        Returns: Json
      }
      momentum_last_delivery_at: {
        Args: { p_exclude?: string; p_jid: string }
        Returns: string
      }
      momentum_min_interval: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      momentum_next_slot: {
        Args: { p_exclude?: string; p_jid: string; p_not_before: string }
        Returns: string
      }
      momentum_plan_exact: {
        Args: {
          p_actor?: string
          p_destinations: Json
          p_first_at: string
          p_item: string
        }
        Returns: {
          delivery_id: string
          destination_jid: string
          outcome: string
          planned_at: string
        }[]
      }
      momentum_record_distribution: {
        Args: {
          p_actor?: string
          p_confidence: string
          p_distributed_at?: string
          p_evidence: string
          p_item: string
          p_jid: string
          p_note?: string
          p_origin: string
          p_statement?: string
          p_status: string
        }
        Returns: {
          id: string
          outcome: string
        }[]
      }
      momentum_release_due: {
        Args: { p_limit?: number }
        Returns: {
          delivery_id: string
          detail: string
          outcome: string
        }[]
      }
      momentum_retime_item: {
        Args: { p_actor?: string; p_first_at: string; p_item: string }
        Returns: {
          delivery_id: string
          destination_jid: string
          new_planned_at: string
          old_planned_at: string
        }[]
      }
      momentum_retract_distribution: {
        Args: { p_actor?: string; p_id: string; p_reason: string }
        Returns: {
          id: string
          outcome: string
        }[]
      }
      momentum_slot_conflict: {
        Args: { p_exclude_item?: string; p_jid: string; p_slot: string }
        Returns: string
      }
      momentum_sync_deliveries: {
        Args: Record<PropertyKey, never>
        Returns: {
          n: number
          outcome: string
        }[]
      }
      momentum_sync_delivery_from_post: {
        Args: { p_post: string }
        Returns: string
      }
      momentum_verify_group: {
        Args: {
          p_confirmed_count: number
          p_jid: string
          p_tolerance?: number
          p_verifier: string
        }
        Returns: string
      }
      plan_content_delivery: {
        Args: {
          p_actor?: string
          p_destinations: Json
          p_first_at: string
          p_item: string
        }
        Returns: {
          delivery_id: string
          destination_jid: string
          outcome: string
          planned_at: string
        }[]
      }
      queue_momentum_post: { Args: { p_delivery_id: string }; Returns: string }
      reconcile_maytapi_send: {
        Args: { p_id: string; p_note: string; p_outcome: string }
        Returns: undefined
      }
      record_source_article: {
        Args: {
          p_actor?: string
          p_plain: string
          p_raw: string
          p_slug: string
          p_title: string
          p_updated_at: string
        }
        Returns: number
      }
      reject_content_item: {
        Args: { p_actor?: string; p_item: string; p_reason: string }
        Returns: undefined
      }
      release_cadence_send_slot: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      release_demographics_recovery_phone: {
        Args: { p_contact_id?: string; p_phone_normalized: string }
        Returns: Json
      }
      release_message_slot: {
        Args: { p_contact_id: string }
        Returns: undefined
      }
      release_parked_campaign_item: {
        Args: {
          p_action: string
          p_admin_user_id: string
          p_campaign: string
          p_evidence: string
          p_evidence_source: string
          p_idempotency_key: string
          p_ledger_id?: string
          p_outcome: string
          p_resume_at?: string
          p_subject_id: string
        }
        Returns: Json
      }
      reserve_cadence_send_slot: { Args: { p_limit: number }; Returns: number }
      reserve_demographics_recovery_phone: {
        Args: { p_contact_id?: string; p_phone_normalized: string }
        Returns: Json
      }
      reserve_maytapi_send: {
        Args: {
          p_dedupe_key?: string
          p_destination: string
          p_once?: boolean
          p_ref_id: string
          p_ref_table: string
          p_route: string
        }
        Returns: Json
      }
      reserve_message_slot: { Args: { p_contact_id: string }; Returns: Json }
      resnapshot_content_item: {
        Args: {
          p_actor?: string
          p_body: string
          p_item: string
          p_source_checksum: string
          p_source_slug: string
          p_source_system: string
          p_source_updated_at: string
        }
        Returns: undefined
      }
      restore_held_content_item: {
        Args: {
          p_actor: string
          p_expected_sha: string
          p_item: string
          p_reason: string
          p_slots: Json
        }
        Returns: {
          delivery_id: string
          destination_jid: string
          planned_at: string
        }[]
      }
      retire_content_item: {
        Args: { p_actor?: string; p_item: string }
        Returns: number
      }
      search_knowledge: {
        Args: {
          collection_filter?: string
          max_results?: number
          query_text: string
        }
        Returns: {
          chunk_id: string
          chunk_index: number
          chunk_text: string
          file_collection: string
          file_id: string
          file_title: string
          relevance: number
        }[]
      }
      submit_content_for_review: {
        Args: { p_actor?: string; p_item: string }
        Returns: undefined
      }
      undo_call_sheet_call: { Args: { _call_id: string }; Returns: Json }
    }
    Enums: {
      comm_status: "active" | "closed" | "pending"
      interest_level: "high" | "medium" | "low"
      lead_temperature: "hot" | "warm" | "cold"
      lead_type:
        | "prospect"
        | "registered"
        | "buyer"
        | "vip"
        | "expired"
        | "unclassified"
      message_status: "sent" | "delivered" | "read" | "queued" | "failed"
      message_type: "text" | "image" | "ai"
      trainer_priority: "advisory" | "strong" | "override"
      user_role: "agent" | "admin" | "super_admin"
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
    Enums: {
      comm_status: ["active", "closed", "pending"],
      interest_level: ["high", "medium", "low"],
      lead_temperature: ["hot", "warm", "cold"],
      lead_type: [
        "prospect",
        "registered",
        "buyer",
        "vip",
        "expired",
        "unclassified",
      ],
      message_status: ["sent", "delivered", "read", "queued", "failed"],
      message_type: ["text", "image", "ai"],
      trainer_priority: ["advisory", "strong", "override"],
      user_role: ["agent", "admin", "super_admin"],
    },
  },
} as const
