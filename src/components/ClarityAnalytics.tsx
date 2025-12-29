"use client";

import { useEffect } from "react";
import Clarity from "@microsoft/clarity";

export default function ClarityAnalytics() {
    useEffect(() => {
        Clarity.init("ut3gsq3vf1");
    }, []);

    return null;
}
