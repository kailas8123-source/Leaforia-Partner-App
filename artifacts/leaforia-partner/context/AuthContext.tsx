import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface SellerProfile {
  phone: string;
  name: string;
  shopName: string;
  email: string;
  address: string;
  city: string;
  profileComplete: number;
  kycStatus: "not_started" | "pending" | "approved" | "rejected";
  walletBalance: number;
  bankAccountLast4?: string;
  rating: number;
  totalOrders: number;
  joinedDate: string;
  onboardingDone: boolean;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  profile: SellerProfile | null;
  login: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<SellerProfile>) => Promise<void>;
  completeOnboarding: (data: Partial<SellerProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  profile: null,
  login: async () => {},
  logout: async () => {},
  updateProfile: async () => {},
  completeOnboarding: async () => {},
});

const STORAGE_KEY = "@leaforia_auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<SellerProfile | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const data = JSON.parse(stored) as { profile: SellerProfile };
          setProfile(data.profile);
          setIsAuthenticated(true);
        }
      } catch {}
      setIsLoading(false);
    })();
  }, []);

  const login = useCallback(async (phone: string) => {
    const defaultProfile: SellerProfile = {
      phone,
      name: "",
      shopName: "",
      email: "",
      address: "",
      city: "",
      profileComplete: 20,
      kycStatus: "not_started",
      walletBalance: 12450,
      rating: 4.6,
      totalOrders: 248,
      joinedDate: new Date().toISOString(),
      onboardingDone: false,
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ profile: defaultProfile }));
    setProfile(defaultProfile);
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setProfile(null);
    setIsAuthenticated(false);
  }, []);

  const updateProfile = useCallback(async (updates: Partial<SellerProfile>) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ profile: updated }));
      return updated;
    });
  }, []);

  const completeOnboarding = useCallback(async (data: Partial<SellerProfile>) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data, onboardingDone: true, profileComplete: 70, kycStatus: "pending" as const };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ profile: updated }));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, profile, login, logout, updateProfile, completeOnboarding }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
