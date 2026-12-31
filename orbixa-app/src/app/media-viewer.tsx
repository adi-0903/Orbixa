import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import FileText from 'lucide-react-native/icons/file-text';
import { StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function MediaViewerScreen() {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <BlueprintHeader dark eyebrow="ATTACHMENT" title="Media Viewer" onBack={() => router.back()} />
      <View style={styles.body}>
        <View style={styles.previewBox}>
          <FileText size={48} color={COLORS.indigoLight} strokeWidth={1.5} />
          <Text style={styles.fileName}>No attachment selected</Text>
          <Text style={styles.fileMeta}>Open a file from a chat to view it here.</Text>
        </View>
        <PrimaryButton
          label="Go Back"
          variant="white"
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.obsidian },
  body: { flex: 1, padding: 22, justifyContent: 'space-between' },
  previewBox: {
    flex: 1,
    marginVertical: 24,
    borderRadius: 20,
    backgroundColor: COLORS.obsidianElevated,
    borderWidth: 1,
    borderColor: COLORS.obsidianBorder,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 20,
  },
  fileName: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  fileMeta: { fontFamily: FONTS.mono, fontSize: 11, color: COLORS.textDarkDim, textAlign: 'center' },
});
