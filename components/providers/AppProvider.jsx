"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AppContext } from "./AppContext";
import AuthModal from "@/components/modals/AuthModal";
import AddListingModal from "@/components/modals/AddListingModal";
import Icon from "@/components/ui/Icon";
import styles from "./AppProvider.module.css";

const USER_KEY = "ad_user";
const FAV_KEY = "ad_favorites";

export default function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [ready, setReady] = useState(false);
  const [auth, setAuth] = useState({ open: false, mode: "login" });
  const [addOpen, setAddOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", show: false });
  const timerRef = useRef(null);

  // Load persisted state on the client only.
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedFavs = localStorage.getItem(FAV_KEY);
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
    } catch {
      /* ignore storage errors */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch {
      /* ignore storage errors */
    }
  }, [user, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    } catch {
      /* ignore storage errors */
    }
  }, [favorites, ready]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const notify = useCallback((msg) => {
    setToast({ msg, show: true });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  }, []);

  const login = useCallback((profile) => setUser(profile), []);

  const logout = useCallback(() => {
    setUser(null);
    notify("از حساب خود خارج شدید.");
  }, [notify]);

  const toggleFavorite = useCallback((slug) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const openAuth = useCallback((mode = "login") => {
    setAuth({ open: true, mode });
  }, []);

  const closeAuth = useCallback(() => {
    setAuth((prev) => ({ ...prev, open: false }));
  }, []);

  const openAddListing = useCallback(() => setAddOpen(true), []);
  const closeAddListing = useCallback(() => setAddOpen(false), []);

  const value = {
    user,
    favorites,
    toggleFavorite,
    login,
    logout,
    notify,
    openAuth,
    openAddListing,
  };

  return (
    <AppContext.Provider value={value}>
      {children}

      <AuthModal open={auth.open} initialMode={auth.mode} onClose={closeAuth} />
      <AddListingModal open={addOpen} onClose={closeAddListing} />

      <div
        className={`${styles.toast} ${toast.show ? styles.show : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast.msg ? (
          <>
            <Icon name="check" />
            <span>{toast.msg}</span>
          </>
        ) : null}
      </div>
    </AppContext.Provider>
  );
}
