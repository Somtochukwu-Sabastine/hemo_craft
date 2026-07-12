import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { bloodGroups, genotypes, Person } from '@/lib/hemocraft/types';
import { CoupleIcon } from './icons';

const formSchema = z.object({
  user: z.object({
    bloodGroup: z.enum(bloodGroups),
    genotype: z.enum(genotypes),
  }),
  partner: z.object({
    bloodGroup: z.enum(bloodGroups),
    genotype: z.enum(genotypes),
  }),
});

type InputScreenProps = {
  onSubmit: (data: { user: Person; partner: Person }) => void;
  onBack: () => void;
};

export const InputScreen = ({ onSubmit, onBack }: InputScreenProps) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      user: {
        bloodGroup: 'A',
        genotype: 'AA',
      },
      partner: {
        bloodGroup: 'A',
        genotype: 'AA',
      },
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="p-4 sm:p-8 flex flex-col items-center justify-center min-h-screen"
    >
      <div className="flex items-center gap-4 mb-6">
        <CoupleIcon />
        <h1 className="text-3xl font-bold text-primary">Tell Us About You Both</h1>
      </div>
      <p className="text-muted-foreground text-center mb-6 max-w-md">
        Not sure about your genotype? You can find out at any hospital or clinic with a simple blood test.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-4xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-secondary">You</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="user.genotype"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Genotype</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select Genotype" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {genotypes.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="user.bloodGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Blood Group</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select Blood Group" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {bloodGroups.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Your Partner</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <FormField
                  control={form.control}
                  name="partner.genotype"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Partner's Genotype</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select Genotype" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {genotypes.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="partner.bloodGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Partner's Blood Group</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select Blood Group" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {bloodGroups.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button type="button" variant="outline" onClick={onBack} className="w-full sm:w-auto">
              Back to Home
            </Button>
            <Button type="submit" className="w-full sm:w-auto flex-grow">
              Check Compatibility
            </Button>
          </div>
        </form>
      </Form>
    </motion.div>
  );
};