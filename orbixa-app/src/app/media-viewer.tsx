import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Download from 'lucide-react-native/icons/download';
import FileText from 'lucide-react-native/icons/file-text';
import { StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function MediaViewerScreen() {
  const { showToast } = useOrbixa();
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <BlueprintHeader dark eyebrow="ENCRYPTED ATTACHMENT" title="Q4_Spec.pdf" onBack={() => router.back()} right={<StatusPill label="AES-256" tone="darkEmerald" />} />
      <View style={styles.body}>
        <View style={styles.previewBox}>
          <FileText size={48} color={COLORS.indigoLight} strokeWidth={1.5} />
          <Text style={styles.fileName}>Q4_Spec.pdf</Text>
          <Text style={styles.fileMeta}>4.2 MB · EXIF &amp; metadata stripped · Encrypted preview</Text>
        </View>
        <PrimaryButton
          label="Download Encrypted Copy (Preview)"
          variant="white"
          icon={<Download size={16} color={COLORS.obsidian} />}
          onPress={() => showToast('File preview saved locally.')}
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
  fileMeta: { fontFamily: FONTS.mono, fontSize: 10.5, color: COLORS.textDarkDim, textAlign: 'center' },
});
