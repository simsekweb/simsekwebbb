import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

const WhatsappButton = ({ phone, isEnabled }: { phone: string, isEnabled: boolean }) => {
  if (!isEnabled) return null;

  return (
    <motion.a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[60] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#25D366]/40 transition-all group"
    >
      <MessageCircle className="w-8 h-8 fill-current" />
      <div className="absolute right-full mr-4 px-4 py-2 bg-black text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Bize WhatsApp'tan Yazın
      </div>
    </motion.a>
  );
};

export default WhatsappButton;
