"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { InquiryModal } from "@/components/inquiry-modal"

interface InquiryButtonProps {
  chaletName: string
  className?: string
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
}

export function InquiryButton({ chaletName, className, variant = "default", size = "lg" }: InquiryButtonProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Button variant={variant} size={size} onClick={() => setModalOpen(true)} className={className}>
        Demande de renseignements
      </Button>
      <InquiryModal open={modalOpen} onOpenChange={setModalOpen} chaletName={chaletName} />
    </>
  )
}
