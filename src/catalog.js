// Stage 3 only. Preserve repository order until the public endpoints supply it.
import { github } from './content.js'
import { examples } from './examples.js'

const projects = [
  {
    slug: 'dataforge',
    art: 'forge',
    alt: 'Punch-card machine producing linked records',
    capture: 'dataforge-relational',
    dimensions: [1240, 850],
    decision: 'The generator yields batches of rows to the export writer to limit memory use.',
    name: 'DataForge',
    kind: 'Data generation',
    repo: 'DataForge',
    intro: 'Practice data, built to order.',
    summary: 'A Python and Django tool for generating synthetic datasets with relationships that hold across tables.',
    problem: 'A single random spreadsheet is easy to find. Related tables with the right columns, keys and deliberately messy values are harder to come by.',
    implementation: 'I built schema builders for choosing column types and defining relationships. A worker generates records in batches and streams them to export files.',
    stack: 'Python · Django · SQLite',
    status: 'Local application with documented setup and worker startup.',
    architecture: 'Schema → Django job → generation worker → exported dataset.'
  },
  {
    slug: 'signavision-ai',
    art: 'sign',
    alt: 'Optical reader inspecting a road sign',
    capture: 'signavision-overview',
    dimensions: [1440, 900],
    samples: 'sign-samples.png',
    decision: 'The predictor reuses the loaded model. Grad-CAM highlights influential regions.',
    name: 'SignaVision AI',
    kind: 'Traffic sign recognition',
    repo: 'SignaVision-AI',
    intro: 'From pixels to a prediction.',
    summary: 'A local traffic-sign classification application with a trained 43-class convolutional neural network and visual explanations.',
    problem: 'Recognising a road sign means finding the features that survive changes in scale, lighting and blur.',
    implementation: 'I worked through image preparation, a custom TensorFlow/Keras classifier and a Streamlit interface. Grad-CAM visualisations show which regions influenced a prediction.',
    stack: 'Python · TensorFlow/Keras · Streamlit · SQLite',
    status: 'Trained model and local application available in the repository.',
    architecture: 'RGB image → preprocessing → classifier → ranked predictions and heatmap.'
  }
]

const groups = [
  ['Programming Languages', ['Python', 'JavaScript']],
  ['Web Development', ['Django', 'React', 'HTML', 'CSS']],
  ['Databases', ['PostgreSQL', 'SQL', 'SQLite']],
  ['Systems and Development Tools', ['Linux', 'Docker', 'Git', 'GitHub', 'Networking']],
  ['Data and Machine Learning', ['NumPy', 'Pandas', 'TensorFlow', 'Keras', 'Local inference']]
]

function projectRecord({slug, name, intro, stack, art, alt, capture, dimensions, samples, repo, ...details}) {
  const gallery = [{url: '/assets/projects/' + capture + '.jpg', width: dimensions[0], height: dimensions[1], alt: name + ' application screenshot'}]
  if (samples) gallery.push({url: '/assets/projects/' + samples, width: 2100, height: 2100, alt: 'Traffic sign sample images from the dataset'})
  return {
    ...details, slug, name, highlight: intro, technologies: stack.split(' · '),
    illustration: {url: '/assets/projects/' + art + '.webp', width: 880, height: 587, alt}, gallery, githubUrl: github + '/' + repo
  }
}

export const catalog = {
  async skills() {
    return groups.map(([name, names]) => ({
      name, items: names.map(name => {
        const slug = name.toLowerCase().replace('local ', '')
        const example = examples[slug]
        return {name, slug, description: example?.detail, code: example?.code}
      })
    }))
  },
  async projects() {
    return projects.map(projectRecord).map(({slug, name, highlight, technologies, illustration}) =>
      ({slug, name, highlight, technologies, illustration}))
  },
  async project(slug) {
    const match = projects.find(item => item.slug === slug)
    return match ? projectRecord(match) : null
  }
}
