import { useEffect } from "react";

function Script() {
  useEffect(() => {
    const scripts = [
      "/assets/libs/jquery/jquery.min.js",
      "/assets/libs/bootstrap/js/bootstrap.bundle.min.js",
      "/assets/libs/metismenu/metisMenu.min.js",
      "/assets/libs/simplebar/simplebar.min.js",
      "/assets/libs/node-waves/waves.min.js",
      "/assets/libs/apexcharts/apexcharts.min.js",
      "/assets/js/pages/dashboard-blog.init.js",
      "/assets/js/app.js",
    ];

    const loadScripts = async () => {
      for (const src of scripts) {
        if (document.querySelector(`script[src="${src}"]`)) {
          continue;
        }

        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = src;
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
        });
      }
    };

    loadScripts();
  }, []);

  return <div className="rightbar-overlay"></div>;
}

export default Script;
