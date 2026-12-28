import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { JKKN_BDS_CODE, TN_BDS_COLLEGES } from "@/data/tnBdsSeatMatrix"
import { JKKN_MDS_CODE, TN_MDS_COLLEGES } from "@/data/tnMdsSeatMatrix"

const P = "app/academics/details-of-academic-programs/"
const read = (f: string) => readFileSync(f, "utf8")

describe("the JKKN line above the BDS / MDS lists", () => {
  it("quotes the same seats as JKKN's own row in the tables", () => {
    const bds = TN_BDS_COLLEGES.find((c) => c.code === JKKN_BDS_CODE)!
    expect(read(P + "bds/colleges-in-tamil-nadu/page.tsx")).toContain(`JKKN Dental: ${bds.intake} BDS seats`)
    const mds = TN_MDS_COLLEGES.find((c) => c.code === JKKN_MDS_CODE)!
    expect(read("components/mds/MdsClusterPage.tsx")).toContain(`JKKN Dental: ${mds.total} MDS seats`)
  })
})

describe("the fee at the top of the BDS page", () => {
  it("is the same as in the fee table on that page", () => {
    const page = read(P + "bds/page.tsx")
    for (const fee of ["4,50,000", "5,50,000"]) {
      expect(page).toContain(`Rs ${fee} a year`)
      expect(page).toContain(`₹${fee}/year`)
    }
  })
})
