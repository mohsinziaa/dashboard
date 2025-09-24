import { Box, Skeleton, useColorModeValue } from '@chakra-ui/react';

interface ComponentSkeletonProps {
  type: 'mini-stat' | 'chart' | 'table' | 'daily-traffic' | 'pie-chart' | 'tasks';
  height?: string;
  width?: string;
}

export const ComponentSkeleton = ({ type, height, width }: ComponentSkeletonProps) => {
  const skeletonBg = useColorModeValue('gray.200', 'gray.700');
  const cardBg = useColorModeValue('white', 'gray.800');

  const renderSkeleton = () => {
    switch (type) {
      case 'mini-stat':
        return (
          <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Skeleton height="20px" width="60%" mb="10px" />
            <Skeleton height="32px" width="40%" mb="10px" />
            <Skeleton height="16px" width="30%" />
          </Box>
        );

      case 'chart':
        return (
          <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Skeleton height="20px" width="40%" mb="20px" />
            <Skeleton height="200px" width="100%" borderRadius="10px" />
          </Box>
        );

      case 'table':
        return (
          <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Skeleton height="24px" width="30%" mb="20px" />
            <Box>
              {[...Array(5)].map((_, i) => (
                <Box key={i} mb="15px">
                  <Skeleton height="16px" width="100%" mb="8px" />
                  <Skeleton height="16px" width="80%" mb="8px" />
                  <Skeleton height="16px" width="60%" />
                </Box>
              ))}
            </Box>
          </Box>
        );

      case 'daily-traffic':
        return (
          <Box p="15px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Box display="flex" justifyContent="space-between" alignItems="start" mb="20px">
              <Box flex="1">
                <Skeleton height="16px" width="40%" mb="10px" />
                <Box display="flex" alignItems="end">
                  <Skeleton height="32px" width="60px" mr="8px" />
                  <Skeleton height="16px" width="50px" />
                </Box>
              </Box>
              <Box display="flex" alignItems="center">
                <Skeleton height="16px" width="40px" />
              </Box>
            </Box>
            <Skeleton height="180px" width="100%" borderRadius="10px" />
          </Box>
        );

      case 'pie-chart':
        return (
          <Box p="15px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb="20px">
              <Skeleton height="20px" width="50%" />
              <Skeleton height="32px" width="80px" />
            </Box>
            <Box display="flex" alignItems="center" justifyContent="center" mb="20px">
              <Skeleton height="150px" width="150px" borderRadius="50%" />
            </Box>
            <Box display="flex" justifyContent="space-between" p="15px" bg="gray.50" borderRadius="10px">
              <Box>
                <Skeleton height="16px" width="60px" mb="5px" />
                <Skeleton height="20px" width="40px" />
              </Box>
              <Box>
                <Skeleton height="16px" width="50px" mb="5px" />
                <Skeleton height="20px" width="30px" />
              </Box>
            </Box>
          </Box>
        );

      case 'tasks':
        return (
          <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Skeleton height="24px" width="30%" mb="20px" />
            <Box>
              {[...Array(4)].map((_, i) => (
                <Box key={i} display="flex" alignItems="center" mb="15px">
                  <Skeleton height="20px" width="20px" mr="15px" />
                  <Skeleton height="16px" width="70%" />
                </Box>
              ))}
            </Box>
          </Box>
        );

      default:
        return (
          <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" height={height} width={width}>
            <Skeleton height="20px" width="100%" />
          </Box>
        );
    }
  };

  return renderSkeleton();
};
