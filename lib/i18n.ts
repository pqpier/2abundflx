"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Translations
const resources = {
  en: {
    translation: {
      // Common
      app_name: "Focus Flow",
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      confirm: "Confirm",
      error: "Something went wrong",
      success: "Success!",
      add: "Add",
      
      // Navigation
      home: "Home",
      income: "Income",
      buckets: "Buckets",
      progress: "Progress",
      bonus: "Bonus",
      
      // Auth
      login: "Login",
      logout: "Logout",
      email: "Email",
      password: "Password",
      email_placeholder: "your@email.com",
      password_placeholder: "••••••••",
      forgot_password: "Forgot your password?",
      sign_in: "Sign In",
      sign_up: "Sign Up",
      already_have_account: "Already have an account? Sign in",
      dont_have_account: "Don't have an account? Sign up",
      
      // Home/Dashboard
      welcome: "Welcome back",
      welcome_message: "Welcome to Abundance Flow!",
      subtitle: "Let's start your journey of abundance",
      get_started: "Get Started",
      daily_overview: "Daily Overview",
      tasks_completed: "Tasks Completed",
      pomodoros_completed: "Pomodoros Completed",
      current_streak: "Current Streak",
      weekly_goal: "Weekly Goal",
      quick_actions: "Quick Actions",
      start_pomodoro: "Start Pomodoro",
      add_task: "Add Task",
      view_progress: "View Progress",
      todays_focus: "Today's Focus",
      
      // Tasks
      tasks_title: "Tasks",
      all_tasks: "All Tasks",
      active_tasks: "Active",
      completed_tasks: "Completed",
      add_new_task: "Add New Task",
      task_title: "Task Title",
      task_description: "Description",
      priority: "Priority",
      high_priority: "High",
      medium_priority: "Medium",
      low_priority: "Low",
      due_date: "Due Date",
      no_tasks: "No tasks yet",
      mark_complete: "Mark as Complete",
      mark_incomplete: "Mark as Incomplete",
      
      // Pomodoro
      pomodoro_timer: "Pomodoro Timer",
      work_time: "Work Time",
      break_time: "Break Time",
      long_break: "Long Break",
      start: "Start",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      reset: "Reset",
      minutes: "minutes",
      seconds: "seconds",
      session_complete: "Session Complete!",
      take_break: "Time for a break",
      back_to_work: "Back to work!",
      pomodoros_today: "Pomodoros Today",
      total_focus_time: "Total Focus Time",
      
      // Progress
      progress_title: "Progress",
      weekly_overview: "Weekly Overview",
      monthly_stats: "Monthly Stats",
      productivity_score: "Productivity Score",
      tasks_analytics: "Tasks Analytics",
      time_analytics: "Time Analytics",
      streaks: "Streaks",
      achievements: "Achievements",
      daily_average: "Daily Average",
      best_day: "Best Day",
      total_completed: "Total Completed",
      completion_rate: "Completion Rate",
      
      // Settings
      settings_title: "Settings",
      profile: "Profile",
      preferences: "Preferences",
      notifications: "Notifications",
      theme: "Theme",
      light_theme: "Light",
      dark_theme: "Dark",
      system_theme: "System",
      language: "Language",
      timer_settings: "Timer Settings",
      work_duration: "Work Duration",
      short_break_duration: "Short Break",
      long_break_duration: "Long Break",
      sessions_until_long_break: "Sessions until long break",
      sound_notifications: "Sound Notifications",
      desktop_notifications: "Desktop Notifications",
      auto_start_breaks: "Auto-start Breaks",
      auto_start_pomodoros: "Auto-start Pomodoros",
      daily_goal: "Daily Goal",
      weekly_goal_setting: "Weekly Goal",
      
      // Stats
      today: "Today",
      this_week: "This Week",
      this_month: "This Month",
      all_time: "All Time",
      no_data: "No data available",
      
      // Motivational
      keep_going: "Keep going!",
      great_job: "Great job!",
      well_done: "Well done!",
      stay_focused: "Stay focused!",
      almost_there: "Almost there!",
      you_got_this: "You got this!",
    },
  },
};

// Initialize i18n
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    lng: "en", // Default language
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      order: ["localStorage"],
      caches: ["localStorage"],
    },
  });

export default i18n;