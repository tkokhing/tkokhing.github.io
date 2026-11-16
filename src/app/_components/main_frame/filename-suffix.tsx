"use client";

import { datemonthyear } from "@/app/_components/preference/variable";

export default function FilenameSuffix() {
  const suffix = datemonthyear(new Date());
  return (
    <>
      {`${suffix}`}
    </>
  );
}