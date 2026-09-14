import { permanentRedirect } from "next/navigation"

/** 예전 v0 경로. /pricing 으로 영구 이동했습니다. */
export default function ServicesPageRedirect() {
  permanentRedirect("/pricing")
}
