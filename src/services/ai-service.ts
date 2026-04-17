const explanationDictionary: Record<string, string> = {
  policyDeductible:
    "Bu tutar, sigorta tazminatına esas kalan bölüm ödenmeden önce sigortalı tarafından karşılanması gereken kısımdır.",
  occupationalDeduction:
    "Aracın kullanım şekli veya mesleğe bağlı risk profili, ödenecek hasar tutarını etkilediği için bu kesinti uygulanmaktadır.",
  appreciationDeduction:
    "Değiştirilen parçaların aracı hasar öncesi durumuna göre daha yüksek bir değere ulaştırması halinde oluşan fark, kesinti olarak dikkate alınmaktadır.",
  nonDamageAmount:
    "Bu tutar, doğrudan hasar kapsamında değerlendirilmediği için ödeme hesabına dahil edilmemektedir.",
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function explainInsuranceTerm(term: keyof typeof explanationDictionary) {
  await delay(1500);
  return explanationDictionary[term];
}

export async function validateClaimDocument(file: File) {
  await delay(2000);

  const normalizedFileName = file.name.toLowerCase();
  const isValid =
    normalizedFileName.includes("certificate") ||
    normalizedFileName.includes("sertifika") ||
    normalizedFileName.includes("belge");

  return {
    isValid,
    message: isValid
      ? "Yüklenen belge talep edilen evrak ile uyumlu bulunmuş ve inceleme sürecine alınmıştır."
      : "Yüklenen belge talep edilen evrak ile uyumlu bulunmamıştır. Lütfen ilgili belgeyi kontrol ederek yeniden yükleyiniz.",
  };
}
