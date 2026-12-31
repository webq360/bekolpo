"use client";

import { useEffect, useState } from "react";

export interface SettingData {
  _id?: string;
  siteName?: string;
  siteLogo?: string;
  siteEmail?: string;
  sitePhone?: string;
  siteAddress?: string;
  about?: string;
  socialLinks?: {
    facebook?: string;
    youtube?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export function useSettings() {
  const [settings, setSettings] = useState<SettingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchSettings = async () => {
      try {
        const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
        const res = await fetch(`${baseApi}/setting`);
        if (res.ok) {
          const json = await res.json();
          const data = json?.data;
          if (isMounted) {
            if (Array.isArray(data) && data.length > 0) {
              setSettings(data[0]);
            } else if (data && typeof data === "object") {
              setSettings(data);
            }
          }
        }
      } catch (err) {
        console.warn("Could not load site settings, using fallback:", err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchSettings();
    return () => {
      isMounted = false;
    };
  }, []);

  return { settings, isLoading };
}
