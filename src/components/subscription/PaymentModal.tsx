"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark-bg/80 backdrop-blur-sm z-50 transition-opacity"
            onClick={onClose}
          />
          <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-dark-surface border border-dark-border rounded-2xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center pointer-events-auto"
            >
              <div className="w-16 h-16 rounded-full bg-brand-purple/20 flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-brand-purple" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-white mb-2">Payment Successful</h3>
              <p className="text-gray-400 mb-8">
                Your subscription has been updated. A receipt has been sent to your email.
              </p>
              <Button onClick={onClose} className="w-full">
                Go to Dashboard
              </Button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
