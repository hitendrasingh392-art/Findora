import { createContext, useState } from "react";
import {
  MOCK_CLAIMS,
  MOCK_ITEMS,
  MOCK_MATCHES,
  MOCK_NOTIFICATIONS,
  MOCK_USERS,
} from "../services/mockData";
import { ITEM_CATEGORIES } from "../utils/constants";

export const AuthContext = createContext(null);

const DEFAULT_DEMO_USER = {
  id: "user-1",
  name: "Aarav Sharma",
  email: "aarav.sharma@college.edu",
  role: "admin", // Set to admin in Phase 2 preview so you can explore both User and Admin dashboards
  department: "Computer Science",
  phone: "+91 98765 43210",
  contactPreference: "College Email & In-app",
  verified: true,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("findora_demo_user");
    return saved ? JSON.parse(saved) : DEFAULT_DEMO_USER;
  });

  const [items, setItems] = useState(MOCK_ITEMS);
  const [claims, setClaims] = useState(MOCK_CLAIMS);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [users, setUsers] = useState(MOCK_USERS);
  const [categories, setCategories] = useState(ITEM_CATEGORIES);

  const login = (email, role = "student") => {
    const matched = MOCK_USERS.find((u) => u.email === email) || {
      ...DEFAULT_DEMO_USER,
      email,
      name: email.split("@")[0].replace(".", " "),
      role,
    };
    setUser(matched);
    localStorage.setItem("findora_demo_user", JSON.stringify(matched));
    return matched;
  };

  const register = (formData) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      role: formData.role || "student",
      department: formData.department || "General",
      phone: formData.phone || "",
      contactPreference: "College Email & In-app",
      verified: false,
    };
    setUser(newUser);
    localStorage.setItem("findora_demo_user", JSON.stringify(newUser));
    return newUser;
  };

  const verifyOtp = () => {
    if (!user) return;
    const updated = { ...user, verified: true };
    setUser(updated);
    localStorage.setItem("findora_demo_user", JSON.stringify(updated));
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem("findora_demo_user", JSON.stringify(updated));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("findora_demo_user");
  };

  const addItem = (itemData) => {
    const newItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      status: "open",
      reportedBy: {
        id: user?.id || "user-1",
        name: user?.name || "Findora Member",
        role: user?.role || "student",
      },
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const deleteItem = (itemId) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateItemStatus = (itemId, status) => {
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, status } : item))
    );
  };

  const submitClaim = ({ item, privateProof, contactPhone }) => {
    const newClaim = {
      id: `claim-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      itemType: item.type,
      claimantName: user?.name || "Student",
      claimantEmail: user?.email || "student@college.edu",
      contactPhone,
      status: "pending",
      submittedAt: new Date().toISOString(),
      proofSummary: "Private proof submitted (hidden from public view)",
      privateProof,
      reviewerNote: "",
    };
    setClaims((prev) => [newClaim, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: "claim",
        title: "New Claim Submitted",
        message: `Claim submitted for "${item.title}". Review status in My Claims.`,
        read: false,
        link: "/my-claims",
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    return newClaim;
  };

  const updateClaimStatus = (claimId, status, reviewerNote = "") => {
    setClaims((prev) =>
      prev.map((c) =>
        c.id === claimId ? { ...c, status, reviewerNote } : c
      )
    );
  };

  const markNotificationRead = (notifId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleBlockUser = (userId) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, blocked: !u.blocked } : u))
    );
  };

  const addCategory = (categoryName) => {
    const trimmed = categoryName.trim();
    if (!trimmed || categories.includes(trimmed)) return false;
    setCategories((prev) => [...prev, trimmed]);
    return true;
  };

  const removeCategory = (categoryName) => {
    setCategories((prev) => prev.filter((c) => c !== categoryName));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        items,
        matches: MOCK_MATCHES,
        claims,
        notifications,
        users,
        categories,
        login,
        register,
        verifyOtp,
        updateProfile,
        logout,
        addItem,
        deleteItem,
        updateItemStatus,
        submitClaim,
        updateClaimStatus,
        markNotificationRead,
        markAllNotificationsRead,
        toggleBlockUser,
        addCategory,
        removeCategory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
