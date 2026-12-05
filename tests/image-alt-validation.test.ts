import { describe, expect, it } from 'vitest'
import { findImagesWithoutAlt } from '../scripts/verify-image-alt.mjs'

describe('validation des attributs alt des images exportées', () => {
  it('accepte les images informatives et les images décoratives alt vides', () => {
    const html = '<img src="/logo.svg" alt="BTTSPredict"><img src="/separator.svg" alt="">'
    expect(findImagesWithoutAlt(html)).toEqual([])
  })

  it('signale les images qui ne déclarent aucun attribut alt', () => {
    const html = '<img src="/team.png"><img src="/field.png" alt="Terrain">'
    expect(findImagesWithoutAlt(html)).toEqual([{ index: 1, src: '/team.png' }])
  })

  it('ne traite pas les autres éléments comme des images', () => {
    expect(findImagesWithoutAlt('<svg></svg><picture></picture><div>Image</div>')).toEqual([])
  })
})
