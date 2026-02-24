import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, RideRequest, DriverApplication, PredefinedArea } from '../types';
import { ApprovalStatus, UserRole } from '../backend';
import type { Principal } from '@icp-sdk/core/principal';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      // Backend method missing - placeholder
      return null;
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      // Backend method missing - placeholder
      console.log('Saving profile:', profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Approval Queries
export function useIsCallerApproved() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isApproved'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerApproved();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRequestApproval() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.requestApproval();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['isApproved'] });
    },
  });
}

export function useListApprovals() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['approvals'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listApprovals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetApproval() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ user, status }: { user: Principal; status: ApprovalStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setApproval(user, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['approvals'] });
    },
  });
}

// Role Queries
export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['userRole'],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Predefined Areas (Backend missing)
export function useGetAvailableAreas() {
  const { actor, isFetching } = useActor();

  return useQuery<PredefinedArea[]>({
    queryKey: ['availableAreas'],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method missing - return mock data
      return [
        { id: '1', name: 'Downtown', displayName: 'Downtown District' },
        { id: '2', name: 'Uptown', displayName: 'Uptown Area' },
        { id: '3', name: 'Eastside', displayName: 'Eastside Neighborhood' },
        { id: '4', name: 'Westside', displayName: 'Westside Community' },
        { id: '5', name: 'Northgate', displayName: 'Northgate Plaza' },
        { id: '6', name: 'Southpark', displayName: 'Southpark District' },
        { id: '7', name: 'Midtown', displayName: 'Midtown Center' },
        { id: '8', name: 'Riverside', displayName: 'Riverside Area' },
        { id: '9', name: 'Hillside', displayName: 'Hillside Heights' },
        { id: '10', name: 'Lakefront', displayName: 'Lakefront Village' },
      ];
    },
    enabled: !!actor && !isFetching,
  });
}

// Ride Request Queries (Backend missing)
export function useCreateRideRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: Omit<RideRequest, 'id' | 'status' | 'createdAt'>) => {
      if (!actor) throw new Error('Actor not available');
      // Backend method missing - placeholder
      console.log('Creating ride request:', request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passengerRides'] });
      queryClient.invalidateQueries({ queryKey: ['currentRide'] });
    },
  });
}

export function useGetPassengerRides() {
  const { actor, isFetching } = useActor();

  return useQuery<RideRequest[]>({
    queryKey: ['passengerRides'],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method missing - return empty array
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDriverRides() {
  const { actor, isFetching } = useActor();

  return useQuery<RideRequest[]>({
    queryKey: ['driverRides'],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method missing - return empty array
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAvailableRides() {
  const { actor, isFetching } = useActor();

  return useQuery<RideRequest[]>({
    queryKey: ['availableRides'],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method missing - return empty array
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAcceptRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rideId: string) => {
      if (!actor) throw new Error('Actor not available');
      // Backend method missing - placeholder
      console.log('Accepting ride:', rideId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
      queryClient.invalidateQueries({ queryKey: ['driverRides'] });
      queryClient.invalidateQueries({ queryKey: ['currentRide'] });
    },
  });
}

export function useGetCurrentRide() {
  const { actor, isFetching } = useActor();

  return useQuery<RideRequest | null>({
    queryKey: ['currentRide'],
    queryFn: async () => {
      if (!actor) return null;
      // Backend method missing - return null
      return null;
    },
    enabled: !!actor && !isFetching,
  });
}
