class AzkarItem {
  AzkarItem({required this.text, required this.repeat, this.note});

  final String text;
  final int repeat;
  final String? note;

  factory AzkarItem.fromJson(Map<String, dynamic> json) {
    return AzkarItem(
      text: (json['zekr'] ?? json['content'] ?? '') as String,
      repeat: (json['repeat'] as int?) ?? 1,
      note: json['bless'] as String?,
    );
  }
}

class AzkarCollection {
  AzkarCollection({required this.slug, required this.title, required this.items});

  final String slug;
  final String title;
  final List<AzkarItem> items;
}
