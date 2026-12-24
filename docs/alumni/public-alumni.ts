type AlumniRecord = {
  prefix?: string
  hideContact?: boolean
  id: number
  lm_number: number
  name: string
  batch_year: number
  branch?: string
  current?: { role?: string; company?: string; location?: string }
}

export function isDeceased(member: Pick<AlumniRecord, 'prefix'>) {
  return /^late\b/i.test(member.prefix?.trim() ?? '')
}

export function alumniSortName(member: Pick<AlumniRecord, 'prefix' | 'name'>) {
  // Keep memorial listings together under L in the name directory.
  return isDeceased(member) ? `${member.prefix?.trim()} ${member.name}` : member.name
}

export function publicAlumniRecord(member: AlumniRecord) {
  if (!member.hideContact && !isDeceased(member)) return member

  // Keep contact details in the source record and out of the public build.
  const { id, lm_number, prefix, name, batch_year, branch, current } = member
  return {
    id,
    lm_number,
    prefix,
    name,
    batch_year,
    branch,
    current: current && { role: current.role, company: current.company, location: current.location }
  }
}
