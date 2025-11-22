import { useState, useEffect } from 'react';
import { profileAPI } from '../api/endpoints';

export function useProfile(profileId) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (profileId) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [profileId]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await profileAPI.getById(profileId);
      setProfile(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  return { profile, loading, error, refetch: fetchProfile };
}

export function useProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const response = await profileAPI.getAll();
      setProfiles(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch profiles');
    } finally {
      setLoading(false);
    }
  };

  const createProfile = async (data) => {
    try {
      const response = await profileAPI.create(data);
      setProfiles(prev => [...prev, response.data]);
      return { success: true, data: response.data };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error?.message || 'Failed to create profile'
      };
    }
  };

  const updateProfile = async (id, data) => {
    try {
      const response = await profileAPI.update(id, data);
      setProfiles(prev => prev.map(p => p.id === id ? response.data : p));
      return { success: true, data: response.data };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error?.message || 'Failed to update profile'
      };
    }
  };

  const deleteProfile = async (id) => {
    try {
      await profileAPI.delete(id);
      setProfiles(prev => prev.filter(p => p.id !== id));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error?.message || 'Failed to delete profile'
      };
    }
  };

  return {
    profiles,
    loading,
    error,
    refetch: fetchProfiles,
    createProfile,
    updateProfile,
    deleteProfile
  };
}

