import neuroImage from '../../case-studies/neuronet-brain.webp'
import benchImage from '../../case-studies/bench-and-bolt-logo.webp'
import dopaImage from '../../case-studies/dopamenu.webp'

export const projects = [
  {
    title: 'NeuroNet',
    caption: 'Interaction design · Playable prototype',
    description: 'A pattern game that uses immediate feedback to help players learn the rules and see their progress.',
    slug: 'neuronet',
    playUrl: 'https://dhruvi0805.github.io/IS218_Game/play/',
    src: neuroImage,
    color: '#30234c',
    video: '/videos/neuronet-demo.mp4',
  },
  {
    title: 'Bench & Bolts',
    caption: 'Systems design · Bike repair inquiry workflow',
    description: 'A bike repair tracker that connects rider intake, the shop queue, and completed-job earnings.',
    slug: 'bench-and-bolt',
    playUrl: 'https://apink634.github.io/is218-bench-bolt/',
    src: benchImage,
    color: '#201C19',
    video: '/videos/neuronet-demo.mp4',
  },
  {
    title: 'DopaMenu',
    caption: 'Activity discovery · Vending machine interface',
    description: 'An AI-enabled vending machine that turns preferences into an activity shortlist and explains why each pick fits.',
    slug: 'dopamenu',
    playUrl: 'https://dopamenu.dhruvi.live/',
    src: dopaImage,
    color: '#DFE5D9',
    video: '/videos/neuronet-demo.mp4',
  },
].map(project => ({
  ...project,
  href: './case-studies/' + project.slug + '.html',
}))
