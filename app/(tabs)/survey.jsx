import React from 'react';
import { Redirect } from 'expo-router';

export default function SurveyRedirect() {
    return <Redirect href="/(tabs)/CreateSurvey" />;
}
