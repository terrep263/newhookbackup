import { createClient } from '@supabase/supabase-js';

// Get Supabase configuration from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase configuration missing. Please check your environment variables.');
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Assessment data operations
export const assessmentService = {
  // Save assessment responses (for autosave)
  async saveAssessmentResponses(userId, assessmentType, responses, currentQuestionIndex = 0) {
    try {
      const { data, error } = await supabase
        .from('assessment_sessions')
        .upsert({
          user_id: userId,
          assessment_type: assessmentType,
          responses: responses,
          current_question_index: currentQuestionIndex,
          updated_at: new Date().toISOString(),
          status: 'in_progress'
        }, {
          onConflict: 'user_id,assessment_type'
        });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error saving assessment responses:', error);
      return { success: false, error };
    }
  },

  // Load saved assessment responses
  async loadAssessmentResponses(userId, assessmentType) {
    try {
      const { data, error } = await supabase
        .from('assessment_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('assessment_type', assessmentType)
        .eq('status', 'in_progress')
        .single();

      if (error && error.code !== 'PGRST116' && error.code !== 'PGRST205') throw error; // PGRST116 = no rows returned
      return { success: true, data };
    } catch (error) {
      console.error('Error loading assessment responses:', error);
      return { success: false, error };
    }
  },

  // Save final assessment results
  async saveFinalResults(userId, assessmentType, responses, results) {
    try {
      // Save to results table
      const { data: resultData, error: resultError } = await supabase
        .from('assessment_results')
        .insert({
          user_id: userId,
          assessment_type: assessmentType,
          responses: responses,
          results: results,
          completed_at: new Date().toISOString()
        });

      if (resultError) throw resultError;

      // Update session status to completed
      const { error: sessionError } = await supabase
        .from('assessment_sessions')
        .update({ 
          status: 'completed',
          completed_at: new Date().toISOString()
        })
        .eq('user_id', userId)
        .eq('assessment_type', assessmentType);

      if (sessionError) console.warn('Error updating session status:', sessionError);

      return { success: true, data: resultData };
    } catch (error) {
      console.error('Error saving final results:', error);
      return { success: false, error };
    }
  },

  // Load final assessment results
  async loadFinalResults(userId, assessmentType) {
    try {
      const { data, error } = await supabase
        .from('assessment_results')
        .select('*')
        .eq('user_id', userId)
        .eq('assessment_type', assessmentType)
        .order('completed_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116' && error.code !== 'PGRST205') throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error loading final results:', error);
      return { success: false, error };
    }
  },

  // Clear assessment session (for cleanup)
  async clearAssessmentSession(userId, assessmentType) {
    try {
      const { error } = await supabase
        .from('assessment_sessions')
        .delete()
        .eq('user_id', userId)
        .eq('assessment_type', assessmentType);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Error clearing assessment session:', error);
      return { success: false, error };
    }
  },

  // Save couples assessment responses (for autosave)
  async saveCouplesAssessmentResponses(userId, assessmentType, responsesA, responsesB, currentQuestionIndex = 0, currentPhase = 'partnerA', partnerAComplete = false) {
    try {
      const { data, error } = await supabase
        .from('assessment_sessions')
        .upsert({
          user_id: userId,
          assessment_type: assessmentType,
          responses_a: responsesA,
          responses_b: responsesB,
          current_question_index: currentQuestionIndex,
          current_phase: currentPhase,
          partner_a_complete: partnerAComplete,
          updated_at: new Date().toISOString(),
          status: 'in_progress'
        }, {
          onConflict: 'user_id,assessment_type'
        });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error saving couples assessment responses:', error);
      return { success: false, error };
    }
  },

  // Save final couples assessment results
  async saveFinalCouplesResults(userId, assessmentType, responsesA, responsesB) {
    try {
      // Save to results table
      const { data: resultData, error: resultError } = await supabase
        .from('assessment_results')
        .insert({
          user_id: userId,
          assessment_type: assessmentType,
          responses_a: responsesA,
          responses_b: responsesB,
          completed_at: new Date().toISOString()
        });

      if (resultError) throw resultError;

      // Update session status to completed
      const { error: sessionError } = await supabase
        .from('assessment_sessions')
        .update({ 
          status: 'completed',
          completed_at: new Date().toISOString()
        })
        .eq('user_id', userId)
        .eq('assessment_type', assessmentType);

      if (sessionError) console.warn('Error updating session status:', sessionError);

      return { success: true, data: resultData };
    } catch (error) {
      console.error('Error saving final couples results:', error);
      return { success: false, error };
    }
  }
};

// Generate a user ID (for anonymous users)
export const generateUserId = () => {
  // Check if user already has an ID in localStorage
  let userId = localStorage.getItem('dating_dna_user_id');
  
  if (!userId) {
    // Generate a new anonymous user ID
    userId = 'anon_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('dating_dna_user_id', userId);
  }
  
  return userId;
};

export default supabase;