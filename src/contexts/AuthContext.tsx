import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User as DomainUser, AdminRole } from "../domain/models";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { auth } from "../lib/firebase";

interface AuthContextType {
  user: DomainUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  signOut: async () => {},
});

// Mock user data mapping
const MOCK_SUPER_ADMIN: DomainUser = {
  id: "admin-1",
  email: "admin@passyphones.com",
  displayName: "Super Admin",
  role: "super_admin",
  createdAt: new Date(),
  lastLoginAt: new Date(),
  isActive: true,
};

const MOCK_CUSTOMER: DomainUser = {
  id: "cust-1",
  email: "customer@example.com",
  displayName: "Demo Customer",
  role: "customer",
  createdAt: new Date(),
  lastLoginAt: new Date(),
  isActive: true,
};

const mapFirebaseUserToDomain = (firebaseUser: FirebaseUser): DomainUser => {
  if (firebaseUser.email === "admin@passyphones.com") {
    return { ...MOCK_SUPER_ADMIN, id: firebaseUser.uid, email: firebaseUser.email! };
  }

  if (
    firebaseUser.email?.toLowerCase().trim() === "njeirhreinard@gmail.com" || 
    firebaseUser.email?.toLowerCase().trim() === "njeirheinard@gmail.com" ||
    firebaseUser.email?.toLowerCase().trim() === "obenmaxjr@gmail.com"
  ) {
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email!,
      displayName: "Njei Rheinard",
      role: "super_admin",
      createdAt: new Date(firebaseUser.metadata.creationTime || Date.now()),
      lastLoginAt: new Date(firebaseUser.metadata.lastSignInTime || Date.now()),
      isActive: true,
    };
  }
  
  if (firebaseUser.email === "customer@example.com") {
    return { ...MOCK_CUSTOMER, id: firebaseUser.uid, email: firebaseUser.email! };
  }

  // Default fallback
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email || "",
    displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || "User",
    role: "customer",
    createdAt: new Date(firebaseUser.metadata.creationTime || Date.now()),
    lastLoginAt: new Date(firebaseUser.metadata.lastSignInTime || Date.now()),
    isActive: true,
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DomainUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(mapFirebaseUserToDomain(firebaseUser));
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error("Login failed:", error);
      throw new Error(error.message || "Failed to log in. Check your credentials.");
    }
  };

  const register = async (email: string, password: string) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error("Registration failed:", error);
      throw new Error(error.message || "Failed to register account.");
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, signOut }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
