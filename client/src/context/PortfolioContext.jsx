import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  educationApi,
  getApiErrorMessage,
  profileApi,
  projectsApi,
  skillsApi,
} from '../api/api';

const PortfolioContext = createContext(null);

const sortProjects = (items) =>
  [...items].sort((a, b) => {
    const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

const sortSkills = (items) =>
  [...items].sort((a, b) => {
    if (a.category !== b.category) {
      return String(a.category).localeCompare(String(b.category));
    }
    const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
  });

const sortEducation = (items) =>
  [...items].sort((a, b) => {
    const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
  });

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isWakingUp, setIsWakingUp] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async ({ silent = false } = {}) => {
    if (silent) {
      setIsRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    const [profileRes, projectsRes, skillsRes, educationRes] = await Promise.allSettled([
      profileApi.get(),
      projectsApi.getAll(),
      skillsApi.getAll(),
      educationApi.getAll(),
    ]);

    const errors = [];

    if (profileRes.status === 'fulfilled') {
      setProfile(profileRes.value);
    } else if (profileRes.reason?.response?.status === 404) {
      // Unseeded profile is a valid empty state rather than a server outage.
      setProfile(null);
    } else {
      errors.push(getApiErrorMessage(profileRes.reason, 'Failed to load profile'));
    }

    if (projectsRes.status === 'fulfilled') {
      setProjects(sortProjects(Array.isArray(projectsRes.value) ? projectsRes.value : []));
    } else {
      errors.push(getApiErrorMessage(projectsRes.reason, 'Failed to load projects'));
    }

    if (skillsRes.status === 'fulfilled') {
      setSkills(sortSkills(Array.isArray(skillsRes.value) ? skillsRes.value : []));
    } else {
      errors.push(getApiErrorMessage(skillsRes.reason, 'Failed to load skills'));
    }

    if (educationRes.status === 'fulfilled') {
      setEducation(sortEducation(Array.isArray(educationRes.value) ? educationRes.value : []));
    } else {
      errors.push(getApiErrorMessage(educationRes.reason, 'Failed to load education'));
    }

    if (errors.length > 0) {
      setError(errors[0]);
    }

    setLoading(false);
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Show a friendly "waking up" hint if initial API fetch takes longer than 3.5s (e.g. cold Render instance).
  useEffect(() => {
    if (!loading) {
      setIsWakingUp(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setIsWakingUp(true), 3500);
    return () => window.clearTimeout(timer);
  }, [loading]);

  // Immediate live state updaters triggered by AdminPanel CRUD actions.
  const upsertProject = useCallback((project) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p._id === project._id);
      const next = exists
        ? prev.map((p) => (p._id === project._id ? project : p))
        : [...prev, project];
      return sortProjects(next);
    });
  }, []);

  const removeProject = useCallback((id) => {
    setProjects((prev) => prev.filter((p) => p._id !== id));
  }, []);

  const upsertSkill = useCallback((skill) => {
    setSkills((prev) => {
      const exists = prev.some((s) => s._id === skill._id);
      const next = exists
        ? prev.map((s) => (s._id === skill._id ? skill : s))
        : [...prev, skill];
      return sortSkills(next);
    });
  }, []);

  const removeSkill = useCallback((id) => {
    setSkills((prev) => prev.filter((s) => s._id !== id));
  }, []);

  const upsertEducation = useCallback((entry) => {
    setEducation((prev) => {
      const exists = prev.some((e) => e._id === entry._id);
      const next = exists
        ? prev.map((e) => (e._id === entry._id ? entry : e))
        : [...prev, entry];
      return sortEducation(next);
    });
  }, []);

  const removeEducation = useCallback((id) => {
    setEducation((prev) => prev.filter((e) => e._id !== id));
  }, []);

  const groupedSkills = useMemo(
    () => ({
      technical: skills.filter((s) => s.category === 'technical'),
      databases: skills.filter((s) => s.category === 'databases'),
      soft: skills.filter((s) => s.category === 'soft'),
    }),
    [skills]
  );

  const initials = useMemo(() => {
    const name = profile?.name?.trim();
    if (!name) return 'OS';
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
  }, [profile?.name]);

  const value = useMemo(
    () => ({
      profile,
      initials,
      projects,
      skills,
      groupedSkills,
      education,
      resumeUrl: profile?.resumeUrl || '',
      loading,
      isWakingUp,
      isRefreshing,
      error,
      refetchAll: () => fetchAll({ silent: true }),
      retryFetch: () => fetchAll({ silent: false }),
      setProfile,
      upsertProject,
      removeProject,
      upsertSkill,
      removeSkill,
      upsertEducation,
      removeEducation,
    }),
    [
      profile,
      initials,
      projects,
      skills,
      groupedSkills,
      education,
      loading,
      isWakingUp,
      isRefreshing,
      error,
      fetchAll,
      upsertProject,
      removeProject,
      upsertSkill,
      removeSkill,
      upsertEducation,
      removeEducation,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
