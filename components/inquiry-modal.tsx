"use client"

import emailjs from "@emailjs/browser"
import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface InquiryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  chaletName: string
}

export function InquiryModal({ open, onOpenChange, chaletName }: InquiryModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    guests: "",
    arrivalDate: "",
    departureDate: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    emailjs
      .send(
        "service_b727tob",      // SERVICE ID
        "template_xzvg57a",     // TEMPLATE ID
        {
          chalet: chaletName,
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          guests: formData.guests,
          arrival_date: formData.arrivalDate,
          departure_date: formData.departureDate,
          message: formData.message,
        },
        "HJYq86-akM1Pv7G4V"     // PUBLIC KEY
      )
      .then(
        () => {
          setIsLoading(false)
          setSubmitted(true)
          setTimeout(() => {
            setSubmitted(false)
            setFormData({
              firstName: "",
              lastName: "",
              email: "",
              phone: "",
              guests: "",
              arrivalDate: "",
              departureDate: "",
              message: "",
            })
            onOpenChange(false)
          }, 3000)
        },
        (error) => {
          setIsLoading(false)
          console.error("EmailJS error:", error)
          alert("Une erreur est survenue, veuillez réessayer.")
        }
      )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        {!submitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl font-light">Demande de renseignements</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Pour {chaletName}. Le propriétaire vous recontactera rapidement.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input 
                    id="firstName" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleChange} 
                    disabled={isLoading}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input 
                    id="lastName" 
                    name="lastName" 
                    value={formData.lastName} 
                    onChange={handleChange} 
                    disabled={isLoading}
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  disabled={isLoading}
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input 
                  id="phone" 
                  name="phone" 
                  type="tel" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  disabled={isLoading}
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="guests">Nombre de voyageurs</Label>
                <Input
                  id="guests"
                  name="guests"
                  type="number"
                  min="1"
                  value={formData.guests}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="arrivalDate">Date d'arrivée</Label>
                  <Input
                    id="arrivalDate"
                    name="arrivalDate"
                    type="date"
                    value={formData.arrivalDate}
                    onChange={handleChange}
                    disabled={isLoading}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="departureDate">Date de départ</Label>
                  <Input
                    id="departureDate"
                    name="departureDate"
                    type="date"
                    value={formData.departureDate}
                    onChange={handleChange}
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message (optionnel)</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isLoading}
                  rows={4}
                  placeholder="Parlez-nous de votre séjour..."
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? "Envoi en cours..." : "Envoyer ma demande"}
              </Button>
            </form>
          </>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-2">Merci pour votre demande</h3>
              <p className="text-muted-foreground">Le propriétaire vous recontactera rapidement.</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}