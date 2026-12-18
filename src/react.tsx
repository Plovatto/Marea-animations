import { useEffect, useImperativeHandle, useRef, type CSSProperties, type Ref } from 'react'
import { Marea } from './marea'
import type { MareaInput, StyleName, TransitionOptions } from './options/types'

export interface MareaGradientProps extends Omit<MareaInput, 'style'> {
  effect?: StyleName
  className?: string
  style?: CSSProperties
  transitionOptions?: TransitionOptions
  ref?: Ref<Marea | null>
}

export function MareaGradient({
  className,
  style,
  transitionOptions,
  ref,
  effect,
  ...rest
}: MareaGradientProps) {
  const options: MareaInput = effect === undefined ? rest : { ...rest, style: effect }
  const host = useRef<HTMLDivElement>(null)
  const instance = useRef<Marea | null>(null)
  const initial = useRef(options)
  const signature = JSON.stringify(options)
  const applied = useRef(signature)

  useImperativeHandle<Marea | null, Marea | null>(ref, () => instance.current, [])

  useEffect(() => {
    if (!host.current) return
    const marea = new Marea(host.current, initial.current)
    instance.current = marea
    return () => {
      marea.destroy()
      instance.current = null
    }
  }, [])

  useEffect(() => {
    if (signature === applied.current) return
    applied.current = signature
    instance.current?.set(JSON.parse(signature) as MareaInput, transitionOptions)
  }, [signature, transitionOptions])

  return (
    <div
      ref={host}
      className={className}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
    />
  )
}
