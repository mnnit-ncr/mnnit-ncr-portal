import fs from 'node:fs'
import path from 'node:path'
import { isDeceased, publicAlumniRecord } from '../public-alumni'

function sortName(member: { prefix?: string; name: string }) {
  // Keep memorial listings together under L in the name directory.
  return isDeceased(member) ? `${member.prefix?.trim()} ${member.name}` : member.name
}

export default {
  load() {

    const dataDir = path.resolve(__dirname, '../../data/alumni')

    const files = fs.readdirSync(dataDir)
      .filter(file => file.endsWith('.json'))

    const alumni = []

    for (const file of files) {

      const jsonData = JSON.parse(
        fs.readFileSync(path.join(dataDir, file), 'utf-8')
      )

      alumni.push(...jsonData.map(publicAlumniRecord))

    }

    return alumni.sort((a, b) => {

      const nameCompare = sortName(a).localeCompare(sortName(b))
      if (nameCompare !== 0) return nameCompare

      if (a.batch_year !== b.batch_year)
        return a.batch_year - b.batch_year

      return a.lm_number - b.lm_number

    })

  }
}
