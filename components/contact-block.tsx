import { ContactForm } from "@/components/contact-form";
import { OrnamentIcon } from "@/components/ornament-icon";
import { SocialLinks } from "@/components/social-links";

export function ContactBlock() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">Контакты</p>
        <h2>Оставить заявку на экскурсию, лекцию или исследовательский запрос</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-panel">
          <OrnamentIcon name="contact" />
          <h3>Заявка без автоматической оплаты</h3>
          <p>
            Напишите Виктору, если хотите выбрать маршрут, пригласить на лекцию,
            уточнить тему консультации или предложить культурный проект.
          </p>
          <ul>
            <li>экскурсии и лекции согласуются вручную</li>
            <li>ответ приходит после уточнения даты и темы</li>
            <li>публичный email на сайте не размещается</li>
          </ul>
          <div className="contact-links">
            <SocialLinks />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
