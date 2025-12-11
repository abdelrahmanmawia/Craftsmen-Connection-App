import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MessageSquare, CheckCircle } from 'lucide-react';
import type { Craftsman, JobRequest } from '../App';

type BookingFlowProps = {
  craftsman: Craftsman;
  jobRequest: JobRequest | null;
  onBack: () => void;
  onComplete: () => void;
};

export function BookingFlow({ craftsman, jobRequest, onBack, onComplete }: BookingFlowProps) {
  const [step, setStep] = useState<'details' | 'confirm' | 'success'>('details');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState(jobRequest?.problem || '');
  const [estimatedHours, setEstimatedHours] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'details') {
      setStep('confirm');
    } else if (step === 'confirm') {
      setStep('success');
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="mb-2">Réservation Confirmée !</h2>
          <p className="text-gray-600 mb-6">
            Votre demande de réservation a été envoyée à {craftsman.name}. Vous recevrez bientôt une confirmation.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <div className="mb-2">
              <span className="text-gray-600">Date :</span>{' '}
              <span className="text-gray-900">{date}</span>
            </div>
            <div className="mb-2">
              <span className="text-gray-600">Heure :</span>{' '}
              <span className="text-gray-900">{time}</span>
            </div>
            <div>
              <span className="text-gray-600">Coût estimé :</span>{' '}
              <span className="text-gray-900">
                {craftsman.hourlyRate * parseInt(estimatedHours)}€
              </span>
            </div>
          </div>
          <button
            onClick={onComplete}
            className="w-full px-6 py-3 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors"
          >
            Nouvelle Demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour
          </button>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step === 'details'
                    ? 'bg-[#D4824C] text-white'
                    : 'bg-green-500 text-white'
                }`}
              >
                {step === 'details' ? '1' : <CheckCircle className="w-6 h-6" />}
              </div>
              <span className="ml-2 text-gray-700">Détails</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300" />
            <div className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step === 'confirm'
                    ? 'bg-[#D4824C] text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                2
              </div>
              <span className="ml-2 text-gray-700">Confirmation</span>
            </div>
          </div>
        </div>

        {step === 'details' && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="mb-6">Détails de la Réservation</h2>
            
            {/* Craftsman Info */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-6">
              <img
                src={craftsman.photo}
                alt={craftsman.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <p className="text-gray-900">{craftsman.name}</p>
                <p className="text-gray-600">{craftsman.category}</p>
                <p className="text-[#D4824C]">{craftsman.hourlyRate}€/heure</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="date" className="block text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Date Souhaitée
                </label>
                <input
                  type="date"
                  id="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
                />
              </div>

              <div>
                <label htmlFor="time" className="block text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Heure Souhaitée
                </label>
                <input
                  type="time"
                  id="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
                />
              </div>

              <div>
                <label htmlFor="hours" className="block text-gray-700 mb-2">
                  Heures Estimées
                </label>
                <select
                  id="hours"
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((hour) => (
                    <option key={hour} value={hour}>
                      {hour} {hour === 1 ? 'heure' : 'heures'}
                    </option>
                  ))}
                </select>
                <p className="text-gray-600 mt-2">
                  Coût estimé : {craftsman.hourlyRate * parseInt(estimatedHours)}€
                </p>
              </div>

              <div>
                <label htmlFor="description" className="block text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Description du Travail
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={4}
                  placeholder="Veuillez décrire le travail dont vous avez besoin..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors"
              >
                Continuer vers la Confirmation
              </button>
            </form>
          </div>
        )}

        {step === 'confirm' && (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="mb-6">Confirmez Votre Réservation</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={craftsman.photo}
                  alt={craftsman.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="text-gray-900">{craftsman.name}</p>
                  <p className="text-gray-600">{craftsman.category}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600 mb-1">Date</p>
                    <p className="text-gray-900">{date}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Heure</p>
                    <p className="text-gray-900">{time}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-gray-600 mb-1">Description du Travail</p>
                  <p className="text-gray-900">{description}</p>
                </div>

                <div className="bg-[#FDF3ED] rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Tarif Horaire</span>
                    <span className="text-gray-900">{craftsman.hourlyRate}€/h</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Heures Estimées</span>
                    <span className="text-gray-900">{estimatedHours} h</span>
                  </div>
                  <div className="flex justify-between border-t border-[#D4824C]/20 pt-2 mt-2">
                    <span className="text-gray-900">Total Estimé</span>
                    <span className="text-[#D4824C]">
                      {craftsman.hourlyRate * parseInt(estimatedHours)}€
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors"
              >
                Confirmer la Réservation
              </button>
              <button
                type="button"
                onClick={() => setStep('details')}
                className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Modifier les Détails
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}