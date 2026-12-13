// lib/services/api_service.dart
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'auth_service.dart';

typedef JsonMap = Map<String, dynamic>;

class ApiService {
  final AuthService _authService = AuthService();

  String get baseUrl {
    if (kIsWeb) {
      return "http://localhost:3000";
    } else {
      return "http://10.0.2.2:3000";
    }
  }

  Future<void> login(String username, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({
        'username': username,
        'password': password,
      }),
    );

    if (response.statusCode == 201 || response.statusCode == 200) {
      final decoded = json.decode(response.body);
      String token = decoded['access_token'];
      await _authService.saveToken(token);
    } else {
      throw Exception('Username atau Password salah');
    }
  }

  Future<List<JsonMap>> fetchMobileDashboard() async {
    String? token = await _authService.getToken();

    final response = await http.get(
      Uri.parse('$baseUrl/sensor/mobile/dashboard'),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
    );

    if (response.statusCode == 200) {
      final decoded = json.decode(response.body);
      if (decoded is List) {
        return decoded.cast<JsonMap>();
      }
      if (decoded is JsonMap) {
        return [decoded];
      }
      throw Exception('Format data BFF tidak sesuai');
    } else if (response.statusCode == 401) {
      await _authService.logout();
      throw Exception('Sesi berakhir. Silakan login kembali.');
    } else {
      throw Exception('Gagal memuat data dari BFF NestJS: ${response.statusCode}');
    }
  }
}