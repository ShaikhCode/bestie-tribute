"use client";

import { useEffect } from "react";

/**
 * Prints a friendly, styled console banner for anyone who opens DevTools.
 * Purely cosmetic — no UI footprint, no behavioral impact.
 */
export function ConsoleSignature() {
  useEffect(() => {
    const banner = `
%c
██████╗ ███████╗███████╗████████╗██╗███████╗██╗   ██╗███████╗██████╗ ███████╗███████╗
██╔══██╗██╔════╝██╔════╝╚══██╔══╝██║██╔════╝██║   ██║██╔════╝██╔══██╗██╔════╝██╔════╝
██████╔╝█████╗  ███████╗   ██║   ██║█████╗  ██║   ██║█████╗  ██████╔╝███████╗█████╗
██╔══██╗██╔══╝  ╚════██║   ██║   ██║██╔══╝  ╚██╗ ██╔╝██╔══╝  ██╔══██╗╚════██║██╔══╝
██████╔╝███████╗███████║   ██║   ██║███████╗ ╚████╔╝ ███████╗██║  ██║███████║███████╗
╚═════╝ ╚══════╝╚══════╝   ╚═╝   ╚═╝╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝
`;

    console.log(banner, "color:#FF8FAB;font-weight:bold;");
    console.log(
      "%cHey, curious dev 👋 thanks for peeking under the hood.",
      "color:#3D3D3D;font-size:13px;"
    );
    console.log(
      "%cDesigned & Developed by Hussain Shaikh",
      "color:#C8B6FF;font-size:13px;font-weight:bold;"
    );
    console.log("%cGitHub:    https://github.com/ShaikhCode", "color:#3D3D3D;font-size:12px;");
    console.log(
      "%cLinkedIn:  https://www.linkedin.com/in/mohd-hussain-shaikh-6610bb318",
      "color:#3D3D3D;font-size:12px;"
    );
    console.log(
      "%cInstagram: https://instagram.com/hussain.shaikh.17",
      "color:#3D3D3D;font-size:12px;"
    );
    console.log("%cKeep building awesome things 🚀", "color:#FFE66D;font-size:13px;font-weight:bold;");
  }, []);

  return null;
}
