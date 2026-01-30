import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const ContactForm = () => {
    return (
        <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-navy">Name</label>
                    <Input id="name" placeholder="Ihr Name" className="border-navy/20 focus:border-gold" />
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-navy">E-Mail</label>
                    <Input id="email" type="email" placeholder="ihre@email.ch" className="border-navy/20 focus:border-gold" />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-navy">Betreff</label>
                <Input id="subject" placeholder="Worum geht es?" className="border-navy/20 focus:border-gold" />
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-navy">Nachricht</label>
                <Textarea
                    id="message"
                    placeholder="Ihre Nachricht an uns..."
                    className="min-h-[150px] border-navy/20 focus:border-gold"
                />
            </div>

            <Button className="w-full md:w-auto bg-gold hover:bg-gold-dark text-navy font-semibold rounded-full px-8 py-6">
                Nachricht senden
            </Button>
        </form>
    )
}

export default ContactForm
