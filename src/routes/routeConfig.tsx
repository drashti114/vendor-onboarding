import type { RouteObject } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import Forms from '../pages/forms/Forms'
import BasicInfoForm from '../pages/forms/BasicInfoForm'
import BusinessDetailsForm from '../pages/forms/BusinessDetailsForm'
import DocumentsForm from '../pages/forms/DocumentsForm'
import SubmissionReview from '../pages/forms/SubmissionReview'

export const routes: RouteObject[] = [
  {
    path: '',
    element: <Forms />,
    children: [
      {
        index: true,
        element: <Navigate to="basic-info" replace />
      },
      {
        path: 'basic-info',
        element: <BasicInfoForm />
      },
      {
        path: 'business-details',
        element: <BusinessDetailsForm />
      },
      {
        path: 'documents',
        element: <DocumentsForm />
      },
      {
        path: 'review',
        element: <SubmissionReview />
      }
    ]
  },
  {
    path: '*',
    element: <div>Not Found</div>
  }
]


