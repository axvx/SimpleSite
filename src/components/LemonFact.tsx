import { useState, useEffect } from 'react';
import { getLemonFact } from '@/src/services/geminiService';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LemonFact() {
  const [fact, setFact] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const fetchFact = async () => {
    setLoading(true);
    const newFact = await getLemonFact();
    setFact(newFact);
    setLoading(false);
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-serif font-bold text-lemon-dark flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-lemon-primary fill-lemon-primary" />
          Lemon Fact Generator
        </h3>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={fetchFact} 
          disabled={loading}
          className="border-lemon-dark/20 hover:bg-lemon-primary/10"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          New Fact
        </Button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={fact}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card className="border-none bg-lemon-secondary/30 backdrop-blur-sm overflow-hidden shadow-xl shadow-lemon-primary/10">
            <CardContent className="p-8">
              <p className="text-xl md:text-2xl font-medium text-lemon-dark leading-relaxed italic">
                "{fact || 'Loading a fresh fact...'}"
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
      
      <p className="mt-4 text-xs text-center text-lemon-dark/40 font-mono uppercase tracking-widest">
        Powered by Gemini AI
      </p>
    </div>
  );
}
