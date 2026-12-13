import 'package:flutter/material.dart';
import '../shared/theme.dart';

class ControlCard extends StatelessWidget {
  final bool isOn;
  final ValueChanged<bool> onToggle;

  const ControlCard({
    super.key,
    required this.isOn,
    required this.onToggle,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isOn ? const Color(0xFFFFFBEB) : Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: isOn ? AppColors.warning : Colors.black12,
          width: 1.5,
        ),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Icon(
                isOn ? Icons.lightbulb : Icons.lightbulb_outline,
                size: 36,
                color: isOn ? AppColors.warning : Colors.grey,
              ),
              const SizedBox(width: 16),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    "SMART LIGHT CONTROL",
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.bold,
                      letterSpacing: 1.1,
                      color: AppColors.textDark,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    isOn ? "Status: ON" : "Status: OFF",
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: isOn ? AppColors.warning : Colors.grey,
                    ),
                  ),
                ],
              ),
            ],
          ),
          Switch(
            value: isOn,
            activeColor: AppColors.warning,
            onChanged: onToggle,
          ),
        ],
      ),
    );
  }
}