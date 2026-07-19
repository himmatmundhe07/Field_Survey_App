import React, { createContext, useState, useContext } from 'react';

const SurveyContext = createContext();

export const SurveyProvider = ({ children }) => {
    // Current draft
    const [currentSurvey, setCurrentSurvey] = useState({
        siteName: '',
        clientName: '',
        description: '',
        priority: '',
        date: new Date(),
        images: [],
        location: null,
        contact: null,
        notes: '',
    });

    // History of surveys
    const [surveys, setSurveys] = useState([]);

    const updateSurveyField = (field, value) => {
        setCurrentSurvey((prev) => ({
            ...prev,
            [field]: value
        }));
    };

    const submitSurvey = () => {
        const newSurvey = {
            ...currentSurvey,
            id: Date.now().toString(),
            submittedAt: new Date().toISOString(),
        };
        setSurveys((prev) => [newSurvey, ...prev]);
        // Reset current survey
        setCurrentSurvey({
            siteName: '',
            clientName: '',
            description: '',
            priority: '',
            date: new Date(),
            images: [],
            location: null,
            contact: null,
            notes: '',
        });
    };

    const deleteSurvey = (id) => {
        setSurveys((prev) => prev.filter(survey => survey.id !== id));
    };

    return (
        <SurveyContext.Provider value={{
            currentSurvey,
            updateSurveyField,
            surveys,
            submitSurvey,
            deleteSurvey
        }}>
            {children}
        </SurveyContext.Provider>
    );
};

export const useSurvey = () => useContext(SurveyContext);
