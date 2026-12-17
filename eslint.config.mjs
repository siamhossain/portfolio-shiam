import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
  {
    rules: {
      // The site is a static export (images.unoptimized), so next/image adds no
      // optimisation here; plain <img> with explicit loading hints is fine.
      "@next/next/no-img-element": "off",
    },
  },
];

export default config;
