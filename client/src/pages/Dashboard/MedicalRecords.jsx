import React, { useEffect, useState } from 'react';
import { Badge, Box, Heading, HStack, Text, VStack } from '@chakra-ui/react';
import moment from 'moment';
import { LuFileText } from 'react-icons/lu';
import { PatientService } from '../../services/patient.service';
import { EmptyState, ErrorState, LoadingSkeleton } from '../../components';
import { getErrorMessage } from '../../services/api';

const MedicalRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRecords = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await PatientService.getMedicalRecords();
      setRecords(res.data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load medical records.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  return (
    <VStack spacing="20px" align="stretch">
      <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="20px 24px">
        <Heading as="h1" fontSize="22px" fontWeight="800" color="#102B50">
          Medical Records
        </Heading>
        <Text fontSize="13px" color="#64748B">
          Access your consultation summaries, lab reports, and prescriptions securely.
        </Text>
      </Box>

      {loading ? (
        <LoadingSkeleton count={2} columns={{ base: 1 }} height="compact" />
      ) : error ? (
        <ErrorState message={error} onRetry={loadRecords} />
      ) : records.length === 0 ? (
        <EmptyState
          icon={LuFileText}
          title="No Medical Records Available"
          description="Clinical prescriptions, lab reports, and discharge summaries uploaded after your visits will appear here."
        />
      ) : (
        <VStack spacing="14px" align="stretch">
          {records.map((rec) => (
            <Box key={rec._id} bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="20px">
              <HStack justify="space-between" mb="8px" flexWrap="wrap">
                <Badge colorScheme="blue" textTransform="capitalize" borderRadius="6px">
                  {rec.recordType?.replace('_', ' ')}
                </Badge>
                <Text fontSize="12px" color="#64748B">
                  {moment(rec.visitDate).format('MMM D, YYYY')}
                </Text>
              </HStack>
              <Text fontSize="17px" fontWeight="800" color="#172B3D" mb="4px">
                {rec.title}
              </Text>
              <Text fontSize="13px" color="#079BA5" fontWeight="600" mb="8px">
                {rec.doctorName ? `Dr. ${rec.doctorName}` : ''} {rec.department ? `• ${rec.department}` : ''}
              </Text>
              {rec.summary && (
                <Text fontSize="14px" color="#64748B" lineHeight="1.65">
                  {rec.summary}
                </Text>
              )}
            </Box>
          ))}
        </VStack>
      )}
    </VStack>
  );
};

export default MedicalRecords;
