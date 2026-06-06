// import logoAsset from "@/assets/mentor-logo.png.asset.json";

// export function Logo({ className = "h-12 w-12" }: { className?: string }) {
//   return (
//     <img
//       src={logoAsset.url}
//       alt="Mentor – The Learning Spot logo"
//       className={className}
//       width={64}
//       height={64}
//     />
//   );
// }

import mentorLogo from "@/assets/mentor-logo.png";

export function Logo({ className = "h-12 w-12" }) {
  return (
    <img
      src={mentorLogo}
      alt="Mentor – The Learning Spot logo"
      className={className}
    />
  );
}